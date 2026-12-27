# Bài 18 (`ex18`) — Bài viết ẩm thực “Bông điên điển” & Hộp “Hương vị miền Nam”

## 1. Mô tả bài tập

Trang bài viết ẩm thực **“Bông điên điển – Món ngon mùa nước nổi”** kết hợp hộp chuyên đề **“Hương vị miền Nam”** ứng dụng các kỹ thuật bố cục CSS3 hiện đại:

- **Tiêu đề chính 2 dòng (`<h1>` + `<span>`):** Màu cam đậm `#E65100`, dòng trên cỡ `30px` in đậm, dòng dưới `<span>` hiển thị dạng khối (`display: block`), cỡ `0.6em`, nét thường (`font-weight: 400`).
- **Khung bài báo 2 cột (`.article-columns`):** Sử dụng CSS Grid tỉ lệ `2fr 1fr`, `gap: 24px` — cột trái trình bày 2 đoạn văn căn đều (`justify`), cột phải hiển thị ảnh `images/Diendien.jpg` bo góc `8px` trong thẻ ngữ nghĩa `<figure>`.
- **Drop Cap chỉ cho đoạn đầu tiên:** Sử dụng bộ chọn `.article-columns p:first-of-type::first-letter` phóng to chữ **M** lên `3rem`, màu `#E65100`, thả nổi sang trái mà không ảnh hưởng đoạn văn thứ hai.
- **Hộp phụ `<aside>` “Hương vị miền Nam”:** Viền `2px solid #2E7D32`, nền xanh nhạt `#F4FBF4`, bo góc `8px`, `padding: 16px 20px`, `margin-top: 20px`, tiêu đề `<h2>` xanh in nghiêng và danh sách 7 món đặc sản tự động chia 2 cột (`columns: 2; column-gap: 32px;` — 4 mục cột trái, 3 mục cột phải).
- **Trải nghiệm & Trợ năng:** Khai báo bảng màu qua biến `:root`, hỗ trợ `:focus-visible`, dark mode (`prefers-color-scheme: dark`), `prefers-reduced-motion` và responsive tự chuyển về 1 cột trên màn hình nhỏ (`<= 720px` và `<= 560px`).

---

## 2. Hình minh họa kết quả (Demo)

> Lưu ảnh bài viết vào `ex18/images/Diendien.jpg` và ảnh chụp màn hình kết quả vào `ex18/images/screenshot.png`.

![Demo kết quả Bài 18 — Bông điên điển](images/screenshot.png)

---

## 3. Các tệp chính

```text
ex18/
├── index.html          # Cấu trúc HTML5 ngữ nghĩa: header, section 2 cột, figure ảnh & aside 7 món
├── css/
│   └── style.css       # Biến :root, CSS Grid 2fr 1fr, Drop Cap :first-of-type, columns: 2 & responsive
├── images/
│   ├── Diendien.jpg    # Ảnh minh họa bông điên điển (từ bộ tài liệu thực hành)
│   └── screenshot.png  # Ảnh chụp màn hình demo kết quả (tự lưu sau khi chạy)
└── README.md           # Tài liệu mô tả và kiểm thử bài tập 18
```

---

## 4. Cách chạy & Kiểm thử

### Cách chạy
1. Chép ảnh `Diendien.jpg` vào thư mục `ex18/images/Diendien.jpg`.
2. Mở tệp `ex18/index.html` trực tiếp trên trình duyệt, hoặc mở bằng **VS Code** → bấm **Go Live** (**Live Server**).

### Kịch bản kiểm thử
1. **Tiêu đề 2 dòng:** Kiểm tra *“Bông điên điển”* (`30px`, đậm) nằm trên *“Món ngon mùa nước nổi”* (`0.6em`, thường), cùng màu `#E65100`.
2. **Bố cục 2 cột & Drop Cap:** Kiểm tra cột văn bản và ảnh chia tỉ lệ `2fr : 1fr` (`gap: 24px`); chỉ chữ **M** đầu đoạn 1 phóng to `3rem` màu `#E65100`, đoạn 2 giữ cỡ chữ bình thường.
3. **Hộp “Hương vị miền Nam”:** Kiểm tra viền `#2E7D32`, nền `#F4FBF4`, 7 món chia đều 2 cột (`4` món cột trái, `3` món cột phải) với `column-gap: 32px`.
4. **Responsive:** Thu nhỏ cửa sổ xuống `<= 720px` (phần bài báo chuyển 1 cột) và `390px` (danh sách đặc sản chuyển 1 cột), không tràn ngang.

---

## 5. Nguồn tài nguyên & Thông tin sinh viên

- **Tài nguyên hình ảnh:** `Diendien.jpg` lấy từ bộ tài liệu thực hành học phần CSE122 (chỉ sử dụng cho mục đích học tập, phi thương mại).
- **Sinh viên thực hiện:** Nguyễn Công — Mã SV: `2551260994` — Học phần: CSE122 (Phát triển ứng dụng Web cơ bản).
