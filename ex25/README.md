# Bài 25 (`ex25`) — Trang du lịch CSE.TLU Travel với Bootstrap 6 Navbar & Grid

## 1. Mô tả bài tập

Trang chủ giới thiệu các điểm đến du lịch của **CSE.TLU Travel** xây dựng bằng **Bootstrap 6 (`6.0.0-alpha.2`)** qua CDN (JS nạp dạng `type="module"`):

- **Thanh điều hướng (`.navbar`):** `<nav class="navbar lg:navbar-expand bg-primary" data-bs-theme="dark">` với thương hiệu `.navbar-brand.fw-bold` (*CSE.TLU Travel*), nút thu gọn `button.btn-icon.navbar-toggler` (`data-bs-toggle="drawer"`, `data-bs-target="#menu"`) và vùng menu `<dialog class="drawer drawer-end" id="menu">` chứa `.drawer-header`, `.drawer-body` cùng `ul.nav.navbar-nav.ms-auto` (3 mục: *Trang chủ*, *Điểm đến*, *Liên hệ*). Từ `>= 1024px` hiển thị nằm ngang; dưới `1024px` trượt ra dạng Drawer từ bên phải.
- **Khối Hero Banner:** Nằm trong `.container.py-7`, dùng các lớp tiện ích `.p-7.mb-7.bg-white.rounded-5.shadow-sm`, tiêu đề `h1.fs-3xl.fw-bold` (*“Khám phá Việt Nam”*) và đoạn mô tả `p.fg-3.mb-0` (*“Giao diện sử dụng Bootstrap Navbar và Grid 12 cột”*).
- **Lưới 3 địa danh 12 cột (`.row.g-7` + `.md:col-4`):** Chia 3 cột đều nhau từ `md` (`>= 768px`), tự xếp chồng 1 cột trên màn hình nhỏ. Mỗi thẻ `.card.h-100.shadow-sm` có ảnh `.card-img-top` (`height: 180px; object-fit: cover;`), tiêu đề `h5.card-title`, mô tả `p.card-text.fg-3` và nút `a.btn-outline.theme-primary.btn-sm.align-self-start` (*“Xem thêm”*) căn thẳng đáy:
  1. **Vịnh Hạ Long** (`images/1-vinh-ha-long.jpg`)
  2. **Thác Bản Giốc** (`images/3-thac-ban-gioc.jpg`)
  3. **Đỉnh Fansipan** (`images/4-fansipan.jpg`)
- **Chân trang (`<footer>`):** `.bg-black.fg-white.text-center.py-5.mt-7` hiển thị `© 2026 CSE.TLU - Bootstrap 6`.

---

## 2. Hình minh họa kết quả (Demo)

> Chụp ảnh màn hình kết quả và lưu vào `ex25/images/screenshot.png`.

![Demo kết quả Bài 25 — Trang du lịch CSE.TLU Travel (Bootstrap 6)](images/screenshot.png)

---

## 3. Các tệp chính

```text
ex25/
├── index.html          # Cấu trúc HTML5 nạp Bootstrap 6 CDN (CSS + module JS), Navbar Drawer, Hero, Grid 3 cột & Footer
├── css/
│   └── style.css       # Chiều cao ảnh .card-img-top 180px object-fit: cover, căn nút đáy, dark mode & focus-visible
├── images/
│   ├── 1-vinh-ha-long.jpg  # Ảnh Vịnh Hạ Long (680×453)
│   ├── 3-thac-ban-gioc.jpg # Ảnh Thác Bản Giốc (588×340)
│   ├── 4-fansipan.jpg      # Ảnh Đỉnh Fansipan (667×460)
│   └── screenshot.png      # Ảnh chụp màn hình demo kết quả (tự lưu sau khi chạy)
└── README.md           # Tài liệu mô tả và kiểm thử bài tập 25
```

---

## 4. Cách chạy & Kiểm thử

### Cách chạy
Mở tệp `ex25/index.html` trực tiếp trên trình duyệt (cần kết nối Internet để nạp CDN Bootstrap 6), hoặc mở bằng **VS Code** → bấm **Go Live** (**Live Server**).

### Kịch bản kiểm thử
1. **Desktop (`1280px`):** Thanh điều hướng xanh dương hiển thị ngang với 3 mục căn phải (`ms-auto`); khối Hero nền trắng bo góc phía trên; 3 thẻ địa danh chia đều 3 cột (`md:col-4`), ảnh cao bằng nhau `180px`, nút *“Xem thêm”* thẳng hàng ở đáy; chân trang đen ở cuối.
2. **Tablet & Mobile (`< 1024px` và `390px`):** Dưới `1024px`, menu thu vào nút hamburger và bấm mở trượt dạng **Drawer** từ bên phải (`<dialog class="drawer drawer-end">`), bấm nút `×` đóng Drawer mượt mà; dưới `768px`, 3 thẻ tự xếp thành 1 cột dọc không tràn ngang.
3. **Console & Trợ năng:** Mở DevTools Console (`F12`) xác nhận không có lỗi nạp module JS/CSS; toàn bộ liên kết điều hướng trỏ tới đúng `id` trên trang.

---

## 5. Nguồn tài nguyên & Thông tin sinh viên

- **Thư viện & Hình ảnh:** Bootstrap `6.0.0-alpha.2` qua jsDelivr CDN; 3 ảnh địa danh thuộc bộ tài liệu thực hành học phần CSE122 (chỉ phục vụ mục đích học tập, phi thương mại).
- **Sinh viên thực hiện:** Nguyễn Công — Mã SV: `2551260994` — Học phần: CSE122 (Phát triển ứng dụng Web cơ bản).
