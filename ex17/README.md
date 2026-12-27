# Bài 17 (`ex17`) — Biểu mẫu đăng ký tài khoản (Form Validation)

## 1. Mô tả bài tập

Biểu mẫu **Đăng ký tài khoản** kiểm tra dữ liệu đầu vào phía trình duyệt (**Client-side Validation**) hoàn toàn bằng **HTML5, CSS3 và JavaScript thuần** (không sử dụng ảnh ngoài):

- **Khung biểu mẫu `<form>`:** Rộng `560px` (`max-width: 100%`), nền `#FFFFFF`, viền `1px solid #FED7AA`, bo góc `12px`, đặt trên nền trang kem cam `#FFF7ED`.
- **4 trường dữ liệu kiểm tra trực tiếp:**
  1. **Họ và tên:** Không để trống, tối thiểu 2 ký tự (sau khi loại bỏ khoảng trắng đầu/cuối).
  2. **Email:** Kiểm tra định dạng bằng biểu thức chính quy (`/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/`), chỉ rõ nguyên nhân lỗi (thiếu `@`, thiếu tên miền hoặc sai định dạng).
  3. **Mật khẩu:** Tối thiểu 6 ký tự.
  4. **Xác nhận mật khẩu:** Không rỗng và khớp chính xác với ô **Mật khẩu** ở trên; tự động đối chiếu lại ngay khi người dùng chỉnh sửa ô **Mật khẩu**.
- **Phản hồi trực quan tức thì:**
  - **Trạng thái lỗi (`.is-invalid`):** Viền `2px solid #DC2626`, nền `#FEF2F2` kèm dòng thông báo đỏ `✗ [Lý do lỗi cụ thể]`.
  - **Trạng thái hợp lệ (`.is-valid`):** Viền `2px solid #16A34A`, nền `#FFFFFF` kèm dòng thông báo xanh `✓ Hợp lệ`.
  - Kích hoạt kiểm tra cả khi người dùng gõ sửa (`input` event) lẫn khi bấm nút **Đăng ký** (`submit` event với `event.preventDefault()`).
- **Trợ năng & Trải nghiệm:** Đầy đủ `<label for>`, `autocomplete`, `required`, `aria-required="true"`, `aria-describedby`, `aria-invalid`, `aria-live="polite"`, tự động `focus()` vào ô lỗi đầu tiên khi gửi, hỗ trợ `:focus-visible`, dark mode (`prefers-color-scheme: dark`), `prefers-reduced-motion` và responsive dưới `600px`.

---

## 2. Hình minh họa kết quả (Demo)

> Chụp ảnh màn hình kết quả và lưu vào `ex17/images/screenshot.png`.

![Demo kết quả Bài 17 — Biểu mẫu đăng ký tài khoản](images/screenshot.png)

---

## 3. Các tệp chính

```text
ex17/
├── index.html          # Biểu mẫu đăng ký 4 trường với thẻ ngữ nghĩa và thuộc tính trợ năng
├── css/
│   └── style.css       # Biến :root, khung cam #FFF7ED/#FED7AA, trạng thái .is-invalid/.is-valid, dark mode & responsive
├── js/
│   └── script.js       # Kiểm tra dữ liệu đầu vào theo sự kiện input/submit, Regex Email và đối chiếu mật khẩu
├── images/
│   └── screenshot.png  # Ảnh chụp màn hình demo kết quả (tự lưu sau khi chạy)
└── README.md           # Tài liệu mô tả và kịch bản kiểm thử bài tập 17
```

---

## 4. Cách chạy & Kiểm thử

### Cách chạy
Mở tệp `ex17/index.html` trực tiếp trên trình duyệt, hoặc mở bằng **VS Code** → bấm **Go Live** (**Live Server**).

### Kịch bản kiểm thử
1. **Bấm Đăng ký khi để trống tất cả:** Cả 4 ô chuyển sang viền đỏ `#DC2626`, nền `#FEF2F2`, hiện thông báo lỗi `✗ ...` dưới từng ô và tự động focus vào ô **Họ và tên**.
2. **Họ và tên hợp lệ & không hợp lệ:** Nhập `"A"` → báo lỗi tối thiểu 2 ký tự; nhập `"Nguyễn Văn An"` → viền xanh `#16A34A` + `✓ Hợp lệ`.
3. **Email theo Regex:** Nhập `"an.nv@"` → hiện `✗ Email không hợp lệ (thiếu tên miền)`; nhập `"an.nv@tlu.edu.vn"` → viền xanh + `✓ Hợp lệ`.
4. **Mật khẩu & Xác nhận mật khẩu:** Nhập `"123"` ở Mật khẩu → hiện `✗ Mật khẩu phải có ít nhất 6 ký tự`; nhập `"123456"` ở cả hai ô → cả hai chuyển xanh; sửa lại ô **Mật khẩu** thành `"1234567"` → ô **Xác nhận mật khẩu** tự động chuyển đỏ báo không khớp.
5. **Gửi thành công:** Khi cả 4 ô đều hợp lệ và bấm **Đăng ký** → hiển thị thông báo đăng ký thành công ngay dưới nút mà không tải lại trang.
6. **Responsive:** Thu nhỏ trình duyệt xuống `390px` → khung biểu mẫu co gọn vừa màn hình, không xuất hiện thanh cuộn ngang.

---

## 5. Thông tin sinh viên

- **Sinh viên thực hiện:** Nguyễn Công — Mã SV: `2551260994` — Học phần: CSE122 (Phát triển ứng dụng Web cơ bản).
