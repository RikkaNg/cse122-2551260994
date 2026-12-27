# Bài 27 (`ex27`) — Danh lam thắng cảnh với Card, Dialog & Accordion (Bootstrap 6)

## 1. Mô tả bài tập

Trang **“Danh lam thắng cảnh”** kết hợp 3 thành phần tương tác chuẩn mới của **Bootstrap 6 (`6.0.0-alpha.2`)** qua CDN (`<script type="module">`):

- **Lưới 3 thẻ địa danh (`.row.g-7` + `.sm:col-6.lg:col-4`):** Hiển thị 1 cột trên điện thoại, 2 cột từ `sm` (`>= 576px`) và 3 cột từ `lg` (`>= 1024px`). Mỗi thẻ `.card.h-100.shadow-sm` gồm ảnh `.card-img-top` cao `175px` (`object-fit: cover`), tiêu đề `h5.card-title`, mô tả `p.card-text.fg-3` và nút `button.btn-solid.theme-danger.mt-auto.w-100` (*“Chi tiết”*) mang `data-bs-toggle="dialog"`, `data-bs-target="#md"`, `data-title` và `data-info`:
  1. **Hang Sơn Đoòng** (`images/2-son-doong.jpg`)
  2. **Đồng bằng sông Cửu Long** (`images/5-mekong.jpg`)
  3. **Động Phong Nha** (`images/6-phong-nha.jpg`)
- **Accordion dựng trên `<details>` (`div.accordion.theme-primary#ac`):** Gồm 2 mục `<details class="accordion-item" name="ac">` (dùng chung `name="ac"` để tự đóng mục còn lại không cần JS), tiêu đề `summary.accordion-header` kèm biểu tượng `svg.accordion-icon` và nội dung `.accordion-body`:
  - *Kinh nghiệm du lịch* (mặc định `open`)
  - *Chi phí dự kiến* (mặc định đóng)
- **Hộp thoại Dialog (`<dialog class="dialog" id="md">`):** Dùng thẻ `<dialog>` gốc của trình duyệt (`.dialog-header`, `h5.dialog-title#mdTitle`, `.btn-close`, `.dialog-body#mdBody`, `.dialog-footer` với nút `button.btn-solid.theme-secondary` `data-bs-dismiss="dialog"`). Tệp `js/script.js` lắng nghe sự kiện `show.bs.dialog` trên `#md` để đọc `event.relatedTarget.dataset.title` / `dataset.info` và cập nhật an toàn bằng `textContent`.

---

## 2. Hình minh họa kết quả (Demo)

> Chụp ảnh màn hình kết quả và lưu vào `ex27/images/screenshot.png`.

![Demo kết quả Bài 27 — Danh lam thắng cảnh với Card, Dialog và Accordion (Bootstrap 6)](images/screenshot.png)

---

## 3. Các tệp chính

```text
ex27/
├── index.html          # Lưới 3 Card, Accordion <details name="ac"> và hộp thoại <dialog id="md"> (Bootstrap 6)
├── css/
│   └── style.css       # Ảnh .card-img-top 175px object-fit: cover, focus-visible, dark mode & responsive
├── js/
│   └── script.js       # Lắng nghe show.bs.dialog cập nhật #mdTitle và #mdBody từ data-title/data-info
├── images/
│   ├── 2-son-doong.jpg # Ảnh Hang Sơn Đoòng (547×365)
│   ├── 5-mekong.jpg    # Ảnh Đồng bằng sông Cửu Long (547×365)
│   ├── 6-phong-nha.jpg # Ảnh Động Phong Nha (640×414)
│   └── screenshot.png  # Ảnh chụp màn hình demo kết quả (tự lưu sau khi chạy)
└── README.md           # Tài liệu mô tả và kiểm thử bài tập 27
```

---

## 4. Cách chạy & Kiểm thử

### Cách chạy
Mở tệp `ex27/index.html` trực tiếp trên trình duyệt (cần kết nối Internet để nạp CDN Bootstrap 6), hoặc mở bằng **VS Code** → bấm **Go Live** (**Live Server**).

### Kịch bản kiểm thử
1. **Lưới Card Responsive:** Kiểm tra hiển thị 3 cột ở `>= 1024px`, 2 cột ở `576px–1023px` và 1 cột ở `390px`; 3 ảnh cao đều `175px`, 3 nút đỏ *“Chi tiết”* nằm thẳng hàng ở đáy mỗi thẻ.
2. **Hộp thoại Dialog (`#md`):** Lần lượt bấm **Chi tiết** trên từng thẻ địa danh → hộp thoại `<dialog>` bật lên với nền mờ, tiêu đề `#mdTitle` và nội dung `#mdBody` cập nhật đúng lịch trình/giá vé của địa danh vừa chọn; kiểm tra đóng bằng nút `×`, nút **Đóng** và phím `Esc`.
3. **Accordion `<details name="ac">`:** Mặc định mục *“Kinh nghiệm du lịch”* mở; bấm *“Chi phí dự kiến”* → mục 2 mở ra và mục 1 tự động đóng lại mà không cần JavaScript.

---

## 5. Nguồn tài nguyên & Thông tin sinh viên

- **Thư viện & Hình ảnh:** Bootstrap `6.0.0-alpha.2` qua jsDelivr CDN; 3 ảnh địa danh thuộc bộ tài liệu thực hành học phần CSE122 (chỉ phục vụ mục đích học tập, phi thương mại).
- **Sinh viên thực hiện:** Nguyễn Công — Mã SV: `2551260994` — Học phần: CSE122 (Phát triển ứng dụng Web cơ bản).
