# Bài 21 (`ex21`) — Bố cục cổng thông tin 4 vùng bằng CSS Grid Areas

## 1. Mô tả bài tập

Trang cổng thông tin **“Hệ thống bài tập Lập trình Web”** xây dựng bố cục 4 vùng rõ rệt bằng **CSS Grid Areas** thay thế hoàn toàn thẻ `<frameset>` lỗi thời:

- **Khung lưới 4 vùng (`.portal-grid`):** Khai báo `grid-template-columns: 200px 1fr 160px;` và bản đồ vùng:
  ```css
  grid-template-areas:
      "banner banner banner"
      "menu main qc";
  ```
- **Vùng Banner (`<header class="portal-banner">`, `grid-area: banner`):** Kéo dài suốt 3 cột, nền đỏ `#C62828` kết hợp ảnh nền `images/Nen_banner.jpg`, dàn hàng ngang bằng Flexbox (`gap: 16px`) gồm ảnh `images/LogoTT.gif` và tiêu đề `<h1>` *“Hệ thống bài tập Lập trình Web”*.
- **Vùng Menu dọc bên trái (`<nav class="side-menu">`, `grid-area: menu`, rộng `200px`):** Nền chuyển sắc đỏ `#C62828 → #8E0000`, gồm 4 liên kết dạng `display: block` có đường phân cách mờ: *Ngôn ngữ HTML*, *Ngôn ngữ JavaScript*, *Các đối tượng trong JavaScript*, *CSS và bố cục hiện đại*.
- **Vùng Nội dung chính ở giữa (`<main class="main-content">`, `grid-area: main`, rộng `1fr`):** Nền `#FFFFFF`, tiêu đề `<h2>` *“Bài tập HTML cơ bản”*, hộp màu vàng `.yellow-box` (`#FFE082`) chứa menu con nằm ngang (*Đảo chuỗi*, *Phân tích chuỗi*, *Tìm và thay thế*) và khung nội dung `.content-box` bên dưới.
- **Vùng Quảng cáo bên phải (`<aside class="ad-sidebar">`, `grid-area: qc`, rộng `160px`):** Xếp dọc (`flex-direction: column; gap: 14px`) hiển thị 2 banner `images/Qcao01.gif` và `images/Qcao02.gif`.
- **Responsive & Trợ năng:** Quy tắc `@media (max-width: 768px)` gộp toàn bộ bố cục về 1 cột (`"banner" "menu" "main" "qc"`), không còn liên kết neo chết, hỗ trợ `:focus-visible`, dark mode (`prefers-color-scheme: dark`) và `prefers-reduced-motion`.

---

## 2. Hình minh họa kết quả (Demo)

> Lưu 4 ảnh tài nguyên (`LogoTT.gif`, `Nen_banner.jpg`, `Qcao01.gif`, `Qcao02.gif`) và ảnh chụp màn hình `screenshot.png` vào thư mục `ex21/images/`.

![Demo kết quả Bài 21 — Bố cục cổng thông tin 4 vùng CSS Grid Areas](images/screenshot.png)

---

## 3. Các tệp chính

```text
ex21/
├── index.html          # Cấu trúc HTML5 ngữ nghĩa 4 vùng: header, nav, main & aside
├── css/
│   └── style.css       # Biến :root, grid-template-areas 4 vùng, gradient menu, dark mode & responsive 1 cột
├── images/
│   ├── LogoTT.gif      # Logo Trung Tâm Tin học trên banner
│   ├── Nen_banner.jpg  # Ảnh nền vùng banner
│   ├── Qcao01.gif      # Banner quảng cáo 1
│   ├── Qcao02.gif      # Banner quảng cáo 2
│   └── screenshot.png  # Ảnh chụp màn hình demo kết quả (tự lưu sau khi chạy)
└── README.md           # Tài liệu mô tả và kiểm thử bài tập 21
```

---

## 4. Cách chạy & Kiểm thử

### Cách chạy
1. Chép 4 tệp ảnh (`LogoTT.gif`, `Nen_banner.jpg`, `Qcao01.gif`, `Qcao02.gif`) vào `ex21/images/`.
2. Mở tệp `ex21/index.html` trực tiếp trên trình duyệt, hoặc mở bằng **VS Code** → bấm **Go Live** (**Live Server**).

### Kịch bản kiểm thử
1. **Bố cục 4 vùng trên Desktop (`>= 1024px`):** Banner kéo dài 3 cột phía trên; hàng dưới chia đúng 3 cột `200px` (menu đỏ chuyển sắc) – `1fr` (nội dung giữa với hộp vàng `#FFE082`) – `160px` (2 ảnh quảng cáo dọc).
2. **Liên kết hoạt động:** Bấm thử toàn bộ 4 mục ở menu trái và 3 mục ở hộp vàng → mọi liên kết đều trỏ tới vùng có thật trên trang, không có liên kết chết.
3. **Responsive di động (`<= 768px` & `390px`):** Bố cục tự gộp về 1 cột theo thứ tự Banner → Menu → Nội dung chính → Quảng cáo, không tràn ngang.

---

## 5. Nguồn tài nguyên & Thông tin sinh viên

- **Tài nguyên hình ảnh:** `LogoTT.gif`, `Nen_banner.jpg`, `Qcao01.gif`, `Qcao02.gif` lấy từ bộ tài liệu thực hành học phần CSE122 (chỉ sử dụng cho mục đích học tập, phi thương mại).
- **Sinh viên thực hiện:** Nguyễn Công — Mã SV: `2551260994` — Học phần: CSE122 (Phát triển ứng dụng Web cơ bản).
