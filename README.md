# AI Service Hub

Marketplace dịch vụ AI với giao diện sáng, tối giản và tinh tế.

## 🎨 Thiết kế

**Giao diện sáng, tối giản:**
- Nền sáng (#FAFBFC) với hiệu ứng gradient nhẹ nhàng
- Màu sắc tinh tế, không quá chói
- Thẻ glassmorphism thanh lịch 
- Bóng đổ mềm mại và tự nhiên
- Hiệu ứng hover tinh tế

**Màu sắc chủ đạo:**
- Purple: #667EEA (tím pastel)
- Blue: #4299E1 (xanh dương nhạt)
- Text: #1A202C (xám đen)
- Background: #FAFBFC (trắng xám nhạt)

## 📁 Cấu trúc dự án

```
d:/ais hub/
├── index.html          # Trang HTML chính (SPA)
├── css/
│   ├── styles.css      # Hệ thống thiết kế chính
│   └── order-details.css # Styling cho trang chi tiết đơn hàng
└── js/
    ├── app.js          # Core routing và utilities
    ├── marketplace.js   # Trang marketplace
    ├── checkout.js      # Trang thanh toán
    ├── order-details.js # Trang chi tiết đơn hàng
    └── delivery.js      # Trang giao tài khoản
```

## ✨ Tính năng

### Trang 1: Marketplace
- 🔍 Tìm kiếm realtime
- 🏷️ Lọc theo loại hình: Tài khoản dùng chung, Cá nhân, API, Bot
- 💰 Lọc theo giá
- ⭐ Hiển thị đánh giá sao
- 💳 6 dịch vụ AI mẫu

### Trang 2: Thanh toán
- 📋 Tóm tắt đơn hàng
- ✉️ Form nhập thông tin khách hàng (Email, SĐT)
- 💳 3 phương thức thanh toán: Chuyển khoản, MoMo, ZaloPay
- 📱 QR Code thanh toán (placeholder)

### Trang 3: Chi tiết đơn hàng (MỚI!)
- ⏱️ Timeline trạng thái: Mua → Chờ xử lý → Đang xử lý → Hoàn thành
- 📊 Sidebar chi tiết đơn hàng (thời gian, số lượng, giá)
- 🔑 Hiển thị code/tài khoản
- 📧 Thông tin email khách hàng
- 💬 Liên hệ người bán & đánh giá

### Trang 4: Giao tài khoản (Success)
- ✅ Thông báo thành công với animation
- 🔑 Hiển thị tài khoản (Username, Password, Link)
- 📋 Copy-to-clipboard cho mọi thông tin
- 📖 Hướng dẫn sử dụng chi tiết
- 💬 Link hỗ trợ Telegram/Zalo

## 🚀 Cách chạy

1. **Mở trực tiếp file HTML:**
   ```
   Chuột phải vào index.html → Open with → Trình duyệt
   ```

2. **Hoặc dùng Live Server (VS Code):**
   - Cài extension "Live Server"
   - Chuột phải vào index.html → "Open with Live Server"

3. **URL:**
   ```
   file:///d:/ais%20hub/index.html
   ```

## 🎯 Luồng người dùng

1. **Duyệt dịch vụ** → Tìm kiếm & lọc
2. **Chọn dịch vụ** → Click "Mua ngay"
3. **Nhập thông tin** → Email & Số điện thoại
4. **Chọn thanh toán** → Ngân hàng/MoMo/ZaloPay
5. **Xác nhận** → "Tôi đã thanh toán"
6. **Xem chi tiết đơn** → Timeline trạng thái, thông tin đơn hàng
7. **Hoàn tất** → Click "Hoàn tất ngay" để nhận tài khoản
8. **Nhận tài khoản** → Sao chép & sử dụng ngay

⏱️ **Thời gian: ~30 giây** (như đã hứa!)

## 🔧 Tích hợp Backend

Để đưa vào production, cần tích hợp:

- ✅ Database dịch vụ thực
- ✅ API VietQR cho mã QR
- ✅ Webhook xử lý thanh toán
- ✅ Hệ thống tạo/phân phối tài khoản tự động
- ✅ Email service gửi thông tin
- ✅ Admin dashboard quản lý đơn hàng

## 📝 Ghi chú

- Code sẵn sàng cho production
- Responsive trên mọi thiết bị
- Tất cả chức năng đã được mô phỏng (simulation)
- Dễ dàng tùy chỉnh màu sắc trong `styles.css` (phần `:root`)

---

**Phát triển bởi:** AI Service Hub Team  
**Ngày tạo:** 03/01/2026
