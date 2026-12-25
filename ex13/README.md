# Bài 13 (`ex13`) — Đồng hồ điện tử LED 7 thanh

## 1. Mô tả bài tập

Trang web hiển thị **đồng hồ điện tử thời gian thực** theo định dạng `hh:mm:ss` sử dụng các ảnh số GIF LED 7 thanh kết hợp lời chào theo giờ hệ thống:

- **Khung đồng hồ nền đen (`#000000`, bo góc `8px`):** Hiển thị 6 chữ số Giờ – Phút – Giây bằng các ảnh `00.gif` → `09.gif` (cao `52px`), ngăn cách bởi 2 ảnh dấu hai chấm nhấp nháy `haicham.gif`.
- **Hộp lời chào nền trắng (`#FFFFFF`, bo góc `10px`):** Đặt căn giữa bên dưới khung đồng hồ, chữ đỏ in nghiêng (`#C62828`), tự động hiển thị *"Chào buổi sáng!"* (trước 12h), *"Chào buổi chiều!"* (12h–17h) hoặc *"Chào buổi tối!"* (từ 18h trở đi).
- **Tối ưu hiệu năng:** Khởi tạo 8 thẻ `<img>` qua `DocumentFragment` một lần duy nhất, dùng `Math.floor(n / 10)` và `n % 10` để tách chữ số hàng chục/đơn vị kết hợp `setInterval(updateClock, 1000)`; chỉ cập nhật `src`/`alt` ở chữ số thực sự thay đổi nên không nhấp nháy hay reset `haicham.gif`.

---

## 2. Hình minh họa kết quả (Demo)

> Chụp ảnh màn hình kết quả và lưu vào `ex13/images/screenshot.png` (hoặc `../screenshots/ex13-desktop.png`) rồi cập nhật đường dẫn bên dưới.

![Demo kết quả Bài 13 — Đồng hồ điện tử LED 7 thanh](images/screenshot.png)

---

## 3. Các tệp chính

```text
ex13/
├── index.html          # Cấu trúc HTML5 ngữ nghĩa: khung đồng hồ LED 8 ảnh & hộp lời chào
├── css/
│   └── style.css       # Biến :root, giao diện nền đen/trắng đúng thông số, responsive & dark mode
├── js/
│   └── script.js       # Tách hàng chục/đơn vị, chỉ cập nhật chữ số thay đổi theo setInterval(1000)
├── images/
│   ├── 00.gif … 09.gif # 10 ảnh chữ số LED 7 thanh
│   └── haicham.gif     # Ảnh dấu hai chấm nhấp nháy
└── README.md           # Tài liệu mô tả bài tập 13
```

---

## 4. Cách chạy & Kiểm thử

### Cách chạy
Mở tệp `ex13/index.html` trực tiếp trên trình duyệt, hoặc mở bằng **VS Code** → bấm **Go Live** (**Live Server**).

### Kịch bản kiểm thử
1. **Tự động chạy khi mở trang:** Đồng hồ hiển thị đúng giờ hệ thống ngay lập tức và nhảy đều mỗi giây mà không cần bấm nút.
2. **Lời chào theo buổi:** Kiểm tra dòng chữ bên dưới đồng hồ khớp với khung giờ (`< 12h`, `12h–17h`, `>= 18h`).
3. **Responsive:** Thu nhỏ cửa sổ trình duyệt xuống `<= 480px` → chữ số tự thu gọn cao `38px`, không tràn ngang.

---

## 5. Nguồn tài nguyên & Thông tin sinh viên

- **Tài nguyên hình ảnh:** `00.gif`–`09.gif` và `haicham.gif` cung cấp theo bộ tài liệu thực hành học phần CSE122 (chỉ dùng cho mục đích học tập).
- **Sinh viên thực hiện:** Nguyễn Công — Mã SV: `2551260994` — Học phần: CSE122 (Phát triển ứng dụng Web cơ bản).
