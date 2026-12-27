# Bài 23 (`ex23`) — Thư viện ảnh với hiệu ứng Hover Zoom & Lớp phủ Gradient

## 1. Mô tả bài tập

Trang **“Thư viện ảnh — Hiệu ứng Hover”** trưng bày 6 danh thắng Việt Nam trên lưới CSS Grid 3 cột kết hợp hiệu ứng phóng to ảnh mượt mà khi rê chuột và lớp phủ chú thích chuyển sắc ở đáy ảnh:

- **Lưới 6 ô ảnh (`.photo-grid`):** Khung tối đa `1000px`, chia 3 cột đều nhau `grid-template-columns: repeat(3, 1fr);`, khoảng cách `gap: 16px`.
- **Ô chứa ảnh (`<figure class="photo-card">`):** Bo góc `12px`, đổ bóng mềm, khai báo `position: relative` và bắt buộc `overflow: hidden` để cắt gọn ảnh khi phóng to không tràn ra ngoài viền bo góc.
- **Hiệu ứng Zoom mượt (`.photo-card img`):** Chiều cao cố định `180px`, `object-fit: cover` (không méo ảnh), mặc định `transform: scale(1.02)`, khi rê chuột (`.photo-card:hover img`) hoặc focus bàn phím phóng to mượt lên `transform: scale(1.12)` với `transition: transform 0.4s ease`.
- **Lớp phủ chú thích (`<figcaption class="photo-overlay">`):** Định vị sát đáy bằng `position: absolute; inset: auto 0 0 0;`, `padding: 10px 14px`, nền `linear-gradient(transparent, rgba(0, 0, 0, 0.75))`, chữ trắng `#FFFFFF` hiển thị tên 6 địa danh (*Vịnh Hạ Long*, *Hang Sơn Đoòng*, *Thác Bản Giốc*, *Fansipan*, *Đồng bằng sông Cửu Long*, *Động Phong Nha*).
- **Tối ưu & Trợ năng:** Ghi đúng kích thước pixel gốc (`width`/`height`) cho toàn bộ 6 tệp ảnh kèm `alt` chi tiết, `decoding="async"` và `loading="lazy"` cho hàng ảnh dưới; hỗ trợ điều hướng bàn phím (`tabindex="0"`, `:focus-visible`), dark mode (`prefers-color-scheme: dark`), `prefers-reduced-motion` và responsive (`3` cột → `2` cột ≤ `820px` → `1` cột ≤ `540px`).

---

## 2. Hình minh họa kết quả (Demo)

> Chụp ảnh màn hình kết quả và lưu vào `ex23/images/screenshot.png`.

![Demo kết quả Bài 23 — Thư viện ảnh Hiệu ứng Hover](images/screenshot.png)

---

## 3. Các tệp chính

```text
ex23/
├── index.html          # Cấu trúc HTML5 ngữ nghĩa: header và lưới 6 thẻ figure/figcaption kèm kích thước gốc
├── css/
│   └── style.css       # Biến :root, Grid 3 cột, overflow: hidden, hover scale(1.12), lớp phủ gradient & responsive
├── images/
│   ├── 1-vinh-ha-long.jpg … 6-phong-nha.jpg   # 6 ảnh danh thắng Việt Nam
│   └── screenshot.png                         # Ảnh chụp màn hình demo kết quả (tự lưu sau khi chạy)
└── README.md           # Tài liệu mô tả và kiểm thử bài tập 23
```

---

## 4. Cách chạy & Kiểm thử

### Cách chạy
Mở tệp `ex23/index.html` trực tiếp trên trình duyệt, hoặc mở bằng **VS Code** → bấm **Go Live** (**Live Server**).

### Kịch bản kiểm thử
1. **Bố cục 3 cột trên Desktop (`>= 1024px`):** 6 ảnh xếp gọn thành 2 hàng × 3 cột trong khung tối đa `1000px`, mỗi ảnh cao `180px` không bị méo tỉ lệ.
2. **Hiệu ứng Hover Zoom & `overflow: hidden`:** Rê chuột lên từng ô ảnh → ảnh phóng to mượt (`scale(1.12)` trong `0.4s`) và bị cắt gọn bên trong viền bo góc `12px`, không tràn viền; tên địa danh trắng nổi rõ trên dải gradient tối ở đáy ảnh.
3. **Điều hướng bàn phím & Responsive:** Nhấn `Tab` duyệt qua từng ô ảnh để kiểm tra viền `:focus-visible` và hiệu ứng zoom; thu nhỏ màn hình xuống `<= 820px` (2 cột) và `390px` (1 cột), không tràn ngang.

---

## 5. Nguồn tài nguyên & Thông tin sinh viên

- **Tài nguyên hình ảnh:** 6 ảnh danh thắng (`1-vinh-ha-long.jpg` đến `6-phong-nha.jpg`) thuộc bộ tài liệu thực hành học phần CSE122 (chỉ phục vụ mục đích học tập, phi thương mại).
- **Sinh viên thực hiện:** Nguyễn Công — Mã SV: `2551260994` — Học phần: CSE122 (Phát triển ứng dụng Web cơ bản).
