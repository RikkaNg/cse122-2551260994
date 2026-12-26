# Bài 14 (`ex14`) — 6 kỳ quan thiên nhiên Việt Nam

## 1. Mô tả bài tập

Trang web giới thiệu **6 kỳ quan thiên nhiên Việt Nam** dạng lưới thẻ 3 cột × 2 hàng, kết xuất tự động từ mảng dữ liệu đối tượng JavaScript:

- **Dải tiêu đề `<header>`:** Nền xanh lá cây đậm (`#2E7D32`), chữ vàng tươi (`#FFEB3B`), căn giữa, `padding: 18px`.
- **Đoạn dẫn nhập:** Chữ xanh đậm (`#1B5E20`), in nghiêng, có đường kẻ ngăn cách `#E0E6DF` bên dưới.
- **Lưới 6 thẻ kỳ quan:** Bố cục CSS Grid 3 cột (`repeat(3, 1fr)`, `gap: 18px`), mỗi thẻ `<article>` viền `1px solid #E0E6DF`, bo góc `8px`, ảnh cao `150px` (`object-fit: cover`) có viền nhấn đáy `3px solid #2E7D32`, tiêu đề đánh số `1.` → `6.` và mô tả chi tiết.
- **Tối ưu & Trợ năng:** Kết xuất DOM qua `DocumentFragment` và `textContent` (một lần reflow duy nhất, an toàn XSS), dùng biến `:root`, `loading="lazy"`, `decoding="async"`, hỗ trợ `prefers-color-scheme: dark`, `prefers-reduced-motion: reduce` và responsive (`768px` → 2 cột, `480px` → 1 cột).

---

## 2. Hình minh họa kết quả (Demo)

![Demo kết quả Bài 14 — 6 kỳ quan thiên nhiên Việt Nam](images/screenshot.png)

---

## 3. Các tệp chính

```text
ex14/
├── index.html                 # Khung HTML5 ngữ nghĩa: header, đoạn dẫn nhập & vùng lưới kỳ quan
├── css/
│   └── style.css              # Biến :root, lưới 3 cột, viền nhấn ảnh 3px, dark mode & responsive
├── js/
│   └── script.js              # Mảng 6 đối tượng kỳ quan & hàm kết xuất thẻ bằng DocumentFragment
├── images/
│   ├── 1-vinh-ha-long.jpg     # Ảnh Vịnh Hạ Long
│   ├── 2-son-doong.jpg        # Ảnh Hang Sơn Đoòng
│   ├── 3-thac-ban-gioc.jpg    # Ảnh Thác Bản Giốc
│   ├── 4-fansipan.jpg         # Ảnh Fansipan
│   ├── 5-mekong.jpg           # Ảnh Đồng bằng sông Cửu Long
│   ├── 6-phong-nha.jpg        # Ảnh Động Phong Nha
│   └── screenshot.png         # Ảnh chụp màn hình kết quả bài làm
└── README.md                  # Tài liệu mô tả bài tập 14
```

---

## 4. Cách chạy & Kiểm thử

### Cách chạy
Mở tệp `ex14/index.html` trực tiếp trên trình duyệt, hoặc mở bằng **VS Code** → bấm **Go Live** (**Live Server**).

### Kịch bản kiểm thử
1. **Hiển thị 6 thẻ kỳ quan:** Đủ 6 thẻ đánh số `1.` đến `6.`, ảnh cao đồng đều `150px` không méo, có viền đáy xanh lá `3px`.
2. **Kiểm tra Console (F12):** Không có lỗi đỏ hay cảnh báo đường dẫn ảnh hỏng.
3. **Responsive:** Màn hình `> 768px` hiển thị 3 cột, `<= 768px` chuyển 2 cột, `<= 480px` chuyển 1 cột.

---

## 5. Nguồn tài nguyên & Thông tin sinh viên

- **Tài nguyên hình ảnh:** Bộ 6 ảnh danh thắng cung cấp theo tài liệu thực hành học phần CSE122 (chỉ dùng cho mục đích học tập).
- **Sinh viên thực hiện:** Nguyễn Công — Mã SV: `2551260994` — Học phần: CSE122 (Phát triển ứng dụng Web cơ bản).
