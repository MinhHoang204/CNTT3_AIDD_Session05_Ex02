# Gói bài tập Session 05

Cần Node.js 22.13 trở lên và Antigravity IDE.

| Thư mục | Dùng cho |
|---|---|
| ex01/app ... ex06/app | Bài 01 đến Bài 06 |
| ex10, ex11, ex12 | Tài liệu đầu vào của Bài 10, 11, 12 |
| starter-booking-app | Bài 07 đến 12, Bài 14 (và 13, 15 nếu chưa có dự án riêng) |
| templates/ai-log.md | Mẫu nhật ký giao việc cho mọi bài |

## Chạy một dự án

Mở đúng thư mục dự án (ví dụ ex01/app) trong Antigravity, rồi:

```text
npm install
npm run server
npm run dev
```

Hai lệnh cuối chạy ở hai cửa sổ terminal. Web ở http://localhost:5190. Chỉ chạy một dự án tại một thời điểm.

- Xem dữ liệu lịch đặt phòng: `npm run show:bookings`.
- Muốn dữ liệu về ban đầu: tắt server, xóa tệp server/data.db, chạy lại.

Không đưa khóa API, mật khẩu hay tệp cấu hình MCP lên GitHub.
