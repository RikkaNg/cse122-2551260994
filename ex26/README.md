# Bài 26 (`ex26`) — Form đăng ký Câu lạc bộ Lập trình Web (Bootstrap 6)

## 1. Mô tả bài tập

Biểu mẫu **“Đăng ký Câu lạc bộ Lập trình Web”** xây dựng bằng **Bootstrap 6 (`6.0.0-alpha.2`)** kết hợp JavaScript thuần xử lý kiểm tra và hiển thị thông báo kết quả (không sử dụng ảnh ngoài):

- **Thẻ khung biểu mẫu:** `<body class="bg-1 py-7">` chứa `.container` và `.card.club-card.shadow-sm.mx-auto` (`max-width: 720px`), tiêu đề `.card-header.bg-success.fg-contrast-success.fw-bold.fs-lg`, phần thân `.card-body.p-7`.
- **Lưới biểu mẫu 6 hàng (`<form id="frmClb" class="row g-5" data-bs-validate>`):**
  1. **Hàng 1 (`.md:col-6.form-field`):** Họ và tên (`#hoTen`, `required`) và Mã sinh viên (`#maSv`, `required`).
  2. **Hàng 2 (`.md:col-6.form-field`):** Email (`#email`, `type="email"`, `required`) và Lớp (`<select id="lop" class="form-control">`: `64KTPM1`, `64KTPM2`, `64CNTT1`, `64HTTT1`).
  3. **Hàng 3 (`.col-12.form-group`):** Nhóm radio nằm ngang `.d-flex.flex-wrap.gap-7` gồm 3 `.form-field` (`input.radio`, `name="kn"`): *HTML5 / CSS3* (mặc định `checked`), *JavaScript*, *Bootstrap 6*.
  4. **Hàng 4 (`.col-12.form-field`):** Mục tiêu tham gia (`textarea.form-control`, `rows="3"`).
  5. **Hàng 5 (`.col-12.form-field`):** Checkbox `input.check` (`checked`, `required`) cam kết tham gia sinh hoạt CLB.
  6. **Hàng 6 (`.col-12.text-end`):** Nút `button.btn-solid.theme-secondary.me-3` (*Nhập lại*, `type="reset"`) và `button.btn-solid.theme-success` (*Đăng ký ngay*, `type="submit"`).
- **Thông báo JavaScript (`#ketQua`):** Chặn tải lại trang (`event.preventDefault()`), kiểm tra hợp lệ (`checkValidity()`), ghi kết quả bằng `textContent` (an toàn XSS) theo mẫu *“Đăng ký thành công: Họ tên (Mã SV - Lớp) | Kỹ năng: …”* rồi bỏ `d-none`; khi bấm **Nhập lại** tự ẩn hộp thông báo.

---

## 2. Hình minh họa kết quả (Demo)

> Chụp ảnh màn hình kết quả và lưu vào `ex26/images/screenshot.png`.

![Demo kết quả Bài 26 — Form đăng ký CLB với Bootstrap 6](images/screenshot.png)

---

## 3. Các tệp chính

```text
ex26/
├── index.html          # Biểu mẫu Bootstrap 6 Card, lưới row g-5, form-field, radio/check & hộp alert #ketQua
├── css/
│   └── style.css       # Giới hạn .club-card max-width: 720px, focus-visible, dark mode & responsive
├── js/
│   └── script.js       # Xử lý submit (checkValidity + hiện #ketQua) và reset (ẩn #ketQua)
├── images/
│   └── screenshot.png  # Ảnh chụp màn hình demo kết quả (tự lưu sau khi chạy)
└── README.md           # Tài liệu mô tả và kiểm thử bài tập 26
```

---

## 4. Cách chạy & Kiểm thử

### Cách chạy
Mở tệp `ex26/index.html` trực tiếp trên trình duyệt (cần kết nối Internet để nạp CDN Bootstrap 6), hoặc mở bằng **VS Code** → bấm **Go Live** (**Live Server**).

### Kịch bản kiểm thử
1. **Bố cục trên Desktop (`1280px`):** Thẻ biểu mẫu rộng tối đa `720px` căn giữa trang, tiêu đề xanh lá, hàng 1 và hàng 2 chia đều 2 cột (`md:col-6`), 3 radio nằm trên 1 dòng ngang, 2 nút căn phải ở đáy.
2. **Kiểm tra dữ liệu bắt buộc:** Bỏ trống Họ và tên / Mã SV / Email (hoặc nhập Email sai định dạng) rồi bấm **Đăng ký ngay** → trình duyệt báo lỗi và không hiện `#ketQua`; thuộc tính `data-bs-validate` tô viền đỏ `:user-invalid` sau khi tương tác.
3. **Đăng ký thành công & Nhập lại:** Điền đầy đủ thông tin, chọn lớp và kỹ năng → bấm **Đăng ký ngay** → hiện hộp xanh `.alert.theme-success` đúng định dạng *“Đăng ký thành công: Họ tên (Mã SV - Lớp) | Kỹ năng: …”*; bấm **Nhập lại** → xóa biểu mẫu và ẩn hộp thông báo.
4. **Responsive (`390px`):** Các trường `.md:col-6` tự xếp chồng 1 cột 100%, không tràn ngang.

---

## 5. Thông tin sinh viên

- **Sinh viên thực hiện:** Nguyễn Công — Mã SV: `2551260994` — Học phần: CSE122 (Phát triển ứng dụng Web cơ bản).
