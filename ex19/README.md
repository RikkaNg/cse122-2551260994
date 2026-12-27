# Bài 19 (`ex19`) — Giới thiệu đồi cát “Mũi Né – Huyền bí và quyến rũ”

## 1. Mô tả bài tập

Trang giới thiệu điểm đến du lịch **“Mũi Né – Huyền bí và quyến rũ”** ứng dụng bố cục CSS Grid 2 cột kết hợp các hiệu ứng bóng đổ và đường viền CSS3:

- **Khung 2 cột (`<article class="destination-article">`):** Rộng `880px` (`max-width: 100%`), bố cục `display: grid; grid-template-columns: 300px 1fr; gap: 28px;`.
- **Cột trái (`300px`):** Ảnh đồi cát `images/muine.jpg` bọc trong thẻ ngữ nghĩa `<figure>`, rộng `100%`, bo góc `8px` và đổ bóng `box-shadow: 0 8px 20px rgba(0, 0, 0, 0.2);`.
- **Cột phải:**
  - **Tiêu đề `<h1>`:** Màu vàng đồng `#C9A227`, cỡ `28px`, bóng đổ kép nổi khối `text-shadow: 1px 1px 0 #FFFFFF, 2px 2px 4px rgba(0, 0, 0, 0.25);`.
  - **Khung nội dung (`.article-content`):** Viền nét đứt cam `2px dashed #E07B00`, bo góc `8px`, `padding: 20px`, chứa 2 đoạn văn giới thiệu căn đều (`justify`).
  - **Từ khóa địa danh (`.highlight-place`):** Làm nổi bật **Phan Thiết** (lần xuất hiện đầu tiên) và **Hòn Rơm** bằng chữ đỏ `#C62828`, `font-weight: 700`.
- **Trải nghiệm & Trợ năng:** Khai báo bảng màu và bóng đổ qua biến `:root`, hỗ trợ `:focus-visible`, dark mode (`prefers-color-scheme: dark`), `prefers-reduced-motion` và responsive tự chuyển về 1 cột dưới `720px`.

---

## 2. Hình minh họa kết quả (Demo)

> Lưu ảnh đồi cát vào `ex19/images/muine.jpg` và ảnh chụp màn hình kết quả vào `ex19/images/screenshot.png`.

![Demo kết quả Bài 19 — Mũi Né – Huyền bí và quyến rũ](images/screenshot.png)

---

## 3. Các tệp chính

```text
ex19/
├── index.html          # Cấu trúc HTML5 ngữ nghĩa: article 2 cột, figure ảnh & khung nội dung 2 đoạn
├── css/
│   └── style.css       # Biến :root, Grid 300px 1fr, box-shadow, text-shadow kép, border dashed & responsive
├── images/
│   ├── muine.jpg       # Ảnh đồi cát Mũi Né (từ bộ tài liệu thực hành)
│   └── screenshot.png  # Ảnh chụp màn hình demo kết quả (tự lưu sau khi chạy)
└── README.md           # Tài liệu mô tả và kiểm thử bài tập 19
```

---

## 4. Cách chạy & Kiểm thử

### Cách chạy
1. Chép ảnh `muine.jpg` vào thư mục `ex19/images/muine.jpg`.
2. Mở tệp `ex19/index.html` trực tiếp trên trình duyệt, hoặc mở bằng **VS Code** → bấm **Go Live** (**Live Server**).

### Kịch bản kiểm thử
1. **Bố cục 2 cột:** Trên màn hình máy tính (`>= 1024px`), khung rộng tối đa `880px`, cột ảnh bên trái rộng `300px`, cột nội dung bên phải giãn phần còn lại (`1fr`), khoảng cách `28px`.
2. **Hiệu ứng CSS3:** Ảnh bo góc `8px` có bóng đổ rõ; tiêu đề màu `#C9A227` cỡ `28px` có bóng đổ kép; khung văn bản viền nét đứt `2px dashed #E07B00`.
3. **Từ khóa nổi bật:** Chỉ từ **Phan Thiết** xuất hiện đầu tiên ở đoạn 1 và **Hòn Rơm** ở đoạn 2 được in đậm màu đỏ `#C62828`.
4. **Responsive:** Thu nhỏ trình duyệt xuống `<= 720px` và `390px` → chuyển gọn thành 1 cột (ảnh trên, chữ dưới), không tràn ngang.

---

## 5. Nguồn tài nguyên & Thông tin sinh viên

- **Tài nguyên hình ảnh:** `muine.jpg` lấy từ bộ tài liệu thực hành học phần CSE122 (chỉ sử dụng cho mục đích học tập, phi thương mại).
- **Sinh viên thực hiện:** Nguyễn Công — Mã SV: `2551260994` — Học phần: CSE122 (Phát triển ứng dụng Web cơ bản).
