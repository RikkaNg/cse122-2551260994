# Bài 28 (`ex28`) — Trình chiếu ảnh Carousel & Tabs (Bootstrap 6)

## 1. Mô tả bài tập

Trang giới thiệu hành trình du lịch **“Khám phá điểm đến”** kết hợp **Bootstrap 6 (`6.0.0-alpha.2`) Carousel (`scroll-snap`)** và **Nav Pills / Tab Content** (JS nạp dạng `type="module"`):

- **Bố cục tổng thể:** Nền trang `.bg-1`, khối `.container` giới hạn `max-width: 900px`, tiêu đề `h1.text-center.fg-primary.fw-bold` (*“Khám phá điểm đến”*).
- **Trình chiếu ảnh (`#trinh.carousel.carousel-overlay.slide`):**
  - Bo góc, cắt tràn và đổ bóng (`.rounded.overflow-hidden.shadow`), tự chạy bằng `data-bs-autoplay="true"`.
  - 3 slide `.carousel-item.position-relative` với ảnh `.d-block.w-100` cao `360px` (`object-fit: cover`), kèm hộp chú thích dựng bằng tiện ích (`position-absolute bottom-0 start-50 translate-middle-x mb-12 bg-black bg-opacity-50 fg-white text-center rounded px-7 py-3`):
    1. **Vịnh Hạ Long** (`images/1-vinh-ha-long.jpg`, `.active`)
    2. **Hang Sơn Đoòng** (`images/2-son-doong.jpg`)
    3. **Thác Bản Giốc** (`images/3-thac-ban-gioc.jpg`)
  - Thanh điều khiển phủ `.carousel-overlay-controls` gồm nút lùi (`data-bs-slide="prev"`), chỉ mục `.carousel-indicators` (`data-bs-slide-to="0/1/2"`) và nút tiến (`data-bs-slide="next"`).
- **Nav Pills & Tab Content (`ul.nav.nav-pills` + `.tab-content`):**
  - Căn giữa bằng `div.d-flex.justify-content-center.mt-9`, 3 nút `button.nav-link` dùng `data-bs-toggle="tab"` trỏ tới `#t1` (*Giới thiệu*, mặc định `.active`), `#t2` (*Lịch trình*) và `#t3` (*Chi phí*).
  - Khung `.tab-content.bg-body.border.p-7.mt-5.rounded.shadow-sm` chứa 3 `.tab-pane` (`#t1` có `.show.active`, tự mờ dần mặc định ở Bootstrap 6 không cần `.fade`).

---

## 2. Hình minh họa kết quả (Demo)

> Chụp ảnh màn hình kết quả và lưu vào `ex28/images/screenshot.png`.

![Demo kết quả Bài 28 — Trình chiếu ảnh Carousel và Tabs (Bootstrap 6)](images/screenshot.png)

---

## 3. Các tệp chính

```text
ex28/
├── index.html          # Cấu trúc Bootstrap 6 Carousel (scroll-snap + overlay controls) & Nav Pills / Tab Content
├── css/
│   └── style.css       # Giới hạn .container 900px, ảnh Carousel 360px object-fit: cover, dark mode & responsive
├── images/
│   ├── 1-vinh-ha-long.jpg  # Slide 1: Vịnh Hạ Long (680×453)
│   ├── 2-son-doong.jpg     # Slide 2: Hang Sơn Đoòng (547×365)
│   ├── 3-thac-ban-gioc.jpg # Slide 3: Thác Bản Giốc (588×340)
│   └── screenshot.png      # Ảnh chụp màn hình demo kết quả (tự lưu sau khi chạy)
└── README.md           # Tài liệu mô tả và kiểm thử bài tập 28
```

---

## 4. Cách chạy & Kiểm thử

### Cách chạy
Mở tệp `ex28/index.html` trực tiếp trên trình duyệt (cần kết nối Internet để nạp CDN Bootstrap 6), hoặc mở bằng **VS Code** → bấm **Go Live** (**Live Server**).

### Kịch bản kiểm thử
1. **Carousel (`#trinh`):** Kiểm tra 3 ảnh trượt mượt bằng nút lùi/tiến (`<` / `>`), bấm trực tiếp 3 chấm chỉ mục `.carousel-indicators` và quan sát tự động chuyển slide (`data-bs-autoplay="true"`); hộp chú thích đen mờ 50% chữ trắng nằm cân giữa phía trên thanh điều khiển.
2. **Nav Pills & Tabs (`#t1`–`#t3`):** Mặc định tab **Giới thiệu** đang chọn và hiển thị đúng nội dung; lần lượt bấm **Lịch trình** và **Chi phí** → nội dung chuyển mượt sang `#t2`, `#t3` tương ứng.
3. **Responsive (`390px`):** Chiều cao ảnh Carousel tự thu gọn về `240px`, hộp chú thích và thanh Nav Pills không tràn ngang.

---

## 5. Nguồn tài nguyên & Thông tin sinh viên

- **Thư viện & Hình ảnh:** Bootstrap `6.0.0-alpha.2` qua jsDelivr CDN; 3 ảnh danh thắng thuộc bộ tài liệu thực hành học phần CSE122 (chỉ phục vụ mục đích học tập, phi thương mại).
- **Sinh viên thực hiện:** Nguyễn Công — Mã SV: `2551260994` — Học phần: CSE122 (Phát triển ứng dụng Web cơ bản).
