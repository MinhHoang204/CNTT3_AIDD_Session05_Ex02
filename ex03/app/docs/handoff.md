# Bàn giao: đổi giờ lịch đặt phòng

## Đã xong (thực tế)
- Có giao diện nút "Đổi giờ" và form nhập giờ mới (`Từ`, `Đến`) ở `src/MyBookings.jsx` (kiểm tra thiếu giờ và `endTime <= startTime` ở client), `npm run build` sạch.

## Chưa xong / Lỗi hiện tại
- **Chưa lưu vào cơ sở dữ liệu:** `saveTimeChange` trong `src/MyBookings.jsx` mới chỉ gọi `setBookings(...)` để sửa state React trên trình duyệt, chưa gọi API nào. Khi tải lại trang hoặc người khác xem, lịch quay về giờ cũ trong `server/data.db`.
- **Chưa có API đổi giờ & chưa giữ lịch cũ theo `cancelled_at`:** `server/index.js` hiện chỉ có `GET /api/rooms`, `GET /api/bookings`, `POST /api/bookings`, `PATCH /api/bookings/:id/cancel` — chưa có endpoint đổi giờ để đánh dấu `cancelled_at` ở dòng cũ và tạo dòng mới.
- **Chưa báo lỗi khi trùng giờ:** Chưa kiểm tra trùng giờ cùng phòng, cùng ngày khi đổi giờ (cả phía server lẫn hiển thị lỗi từ API vào `editError` trên UI).

## Quyết định đã chốt & Quy tắc nghiệp vụ
- Đổi giờ phải được lưu vào cơ sở dữ liệu (`server/data.db`).
- Không sửa dòng cũ: đánh dấu hủy lịch cũ (`cancelled_at`) và tạo lịch mới (thực hiện nguyên tử trong transaction để tránh mất lịch khi có lỗi).
- Nếu giờ mới trùng (giao nhau) với lịch khác đang hoạt động (`cancelled_at IS NULL`) cùng phòng (`room_id`), cùng ngày (`date`), phải trả lỗi (ví dụ HTTP `409`) và hiện thông báo lỗi ngay trên form đổi giờ, không hủy lịch cũ và không tạo lịch mới.

## Việc tiếp theo
1. **Làm trước (hoàn thiện chức năng đổi giờ, chưa làm ô tìm kiếm):**
   - Thêm endpoint đổi giờ trong `server/index.js` đáp ứng đủ 3 quy tắc nghiệp vụ trên.
   - Nối `saveTimeChange` trong `src/MyBookings.jsx` với API mới, dùng `savingId` khi đang gửi, cập nhật danh sách với bản ghi mới (hoặc fetch lại `/api/bookings?owner=Nam`), và hiển thị thông báo lỗi ở `editError` khi server trả lỗi.
   - Kiểm tra lại sau khi sửa: tải lại trang giữ giờ mới, `npm run show:bookings` thấy dòng cũ có `cancelled_at` + có dòng mới, và đổi trùng giờ cùng phòng/ngày báo lỗi.
2. **Làm sau (chỉ thực hiện sau khi đổi giờ đã qua kiểm tra):** Thêm ô tìm kiếm cho danh sách ở màn "Lịch của tôi".
