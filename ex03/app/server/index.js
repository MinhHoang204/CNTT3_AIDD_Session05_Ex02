import {createServer} from 'node:http';
import {db} from './db.js';

const send = (response, status, body) => {
  response.writeHead(status, {'content-type': 'application/json; charset=utf-8'});
  response.end(JSON.stringify(body));
};

const readJson = async (request) => {
  let raw = '';
  for await (const chunk of request) raw += chunk;
  return JSON.parse(raw);
};

const TIME_PATTERN = /^([01]\d|2[0-3]):[0-5]\d$/;

const BOOKING_SELECT = `
  SELECT b.id, b.room_id AS roomId, r.name AS roomName, b.owner, b.title,
         b.date, b.start_time AS startTime, b.end_time AS endTime
  FROM bookings b
  JOIN rooms r ON r.id = b.room_id
`;

const findClash = ({roomId, date, startTime, endTime, excludeId = null}) =>
  db
    .prepare(
      `SELECT id FROM bookings
       WHERE room_id = ? AND date = ? AND cancelled_at IS NULL
         AND (? IS NULL OR id != ?)
         AND start_time < ? AND end_time > ?`,
    )
    .get(roomId, date, excludeId, excludeId, endTime, startTime);

const runInTransaction = (fn) => {
  db.exec('BEGIN IMMEDIATE');
  try {
    const result = fn();
    db.exec('COMMIT');
    return result;
  } catch (err) {
    if (db.isTransaction) db.exec('ROLLBACK');
    throw err;
  }
};

createServer(async (request, response) => {
  try {
    const url = new URL(request.url, 'http://localhost');
    if (request.method === 'GET' && url.pathname === '/api/rooms') {
      return send(response, 200, db.prepare('SELECT * FROM rooms').all());
    }
    if (request.method === 'GET' && url.pathname === '/api/bookings') {
      const owner = url.searchParams.get('owner');
      const baseQuery = `${BOOKING_SELECT} WHERE b.cancelled_at IS NULL`;
      const rows = owner
        ? db.prepare(`${baseQuery} AND b.owner = ? ORDER BY b.date ASC, b.start_time ASC, b.id ASC`).all(owner)
        : db.prepare(`${baseQuery} ORDER BY b.date ASC, b.start_time ASC, b.id ASC`).all();
      return send(response, 200, rows);
    }
    if (request.method === 'POST' && url.pathname === '/api/bookings') {
      let body;
      try {
        body = await readJson(request);
      } catch {
        return send(response, 400, {error: 'Thông tin chưa hợp lệ'});
      }
      const {roomId, owner, title, date, startTime, endTime} = body || {};
      if (!roomId || !owner || !title || !date || !startTime || !endTime || endTime <= startTime) {
        return send(response, 400, {error: 'Thông tin chưa hợp lệ'});
      }
      const clash = findClash({roomId, date, startTime, endTime});
      if (clash) return send(response, 409, {error: 'Phòng đã có người đặt trong giờ này'});
      db.prepare('INSERT INTO bookings (room_id, owner, title, date, start_time, end_time) VALUES (?, ?, ?, ?, ?, ?)').run(
        roomId, owner, title, date, startTime, endTime,
      );
      return send(response, 201, {ok: true});
    }
    const timeMatch = url.pathname.match(/^\/api\/bookings\/(\d+)\/time$/);
    if (request.method === 'PATCH' && timeMatch) {
      const id = Number(timeMatch[1]);
      let body;
      try {
        body = await readJson(request);
      } catch {
        return send(response, 400, {error: 'Thông tin chưa hợp lệ'});
      }
      const {startTime, endTime} = body || {};
      if (
        typeof startTime !== 'string' ||
        typeof endTime !== 'string' ||
        !TIME_PATTERN.test(startTime) ||
        !TIME_PATTERN.test(endTime)
      ) {
        return send(response, 400, {error: 'Vui lòng chọn đầy đủ giờ bắt đầu và giờ kết thúc.'});
      }
      if (endTime <= startTime) {
        return send(response, 400, {error: 'Giờ kết thúc phải sau giờ bắt đầu.'});
      }

      const outcome = runInTransaction(() => {
        const existing = db
          .prepare('SELECT id, room_id, owner, title, date FROM bookings WHERE id = ? AND cancelled_at IS NULL')
          .get(id);
        if (!existing) {
          return {status: 404, body: {error: 'Không tìm thấy lịch đặt phòng'}};
        }
        const clash = findClash({
          roomId: existing.room_id,
          date: existing.date,
          startTime,
          endTime,
          excludeId: existing.id,
        });
        if (clash) {
          return {status: 409, body: {error: 'Phòng đã có người đặt trong giờ này'}};
        }

        const cancelResult = db
          .prepare('UPDATE bookings SET cancelled_at = ? WHERE id = ? AND cancelled_at IS NULL')
          .run(new Date().toISOString(), existing.id);
        if (cancelResult.changes !== 1) {
          throw new Error('Không thể cập nhật lịch cũ');
        }

        const insertResult = db
          .prepare('INSERT INTO bookings (room_id, owner, title, date, start_time, end_time) VALUES (?, ?, ?, ?, ?, ?)')
          .run(existing.room_id, existing.owner, existing.title, existing.date, startTime, endTime);

        const created = db.prepare(`${BOOKING_SELECT} WHERE b.id = ?`).get(insertResult.lastInsertRowid);
        return {status: 200, body: created};
      });

      return send(response, outcome.status, outcome.body);
    }
    const cancelMatch = url.pathname.match(/^\/api\/bookings\/(\d+)\/cancel$/);
    if (request.method === 'PATCH' && cancelMatch) {
      const id = Number(cancelMatch[1]);
      const result = db
        .prepare('UPDATE bookings SET cancelled_at = ? WHERE id = ? AND cancelled_at IS NULL')
        .run(new Date().toISOString(), id);
      if (result.changes === 0) {
        return send(response, 404, {error: 'Không tìm thấy'});
      }
      return send(response, 200, {ok: true});
    }
    return send(response, 404, {error: 'Không tìm thấy'});
  } catch (err) {
    console.error(err);
    return send(response, 500, {error: 'Không thể xử lý yêu cầu'});
  }
}).listen(5191, () => console.log('API: http://localhost:5191'));
