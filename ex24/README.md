# Bài 24 (`ex24`) — Bảng giá khoá học 3 gói dịch vụ (Pricing Table)

## 1. Mô tả bài tập

Trang **“Bảng giá khoá học”** trình bày 3 gói dịch vụ (**Starter**, **Pro**, **Team**) hoàn toàn bằng **HTML5 & CSS3 thuần** (không nạp Bootstrap, không sử dụng ảnh ngoài):

- **Lưới 3 gói (`.plans`):** Khung tối đa `960px`, chia 3 cột đều nhau `grid-template-columns: repeat(3, 1fr);`, `gap: 20px`, `align-items: stretch` đảm bảo cả 3 thẻ có chiều cao bằng nhau.
- **Thẻ gói chuẩn (`<article class="plan">`):** Nền `#FFFFFF`, viền `1px solid #E2E8F0`, bo góc `14px`, `padding: 26px 22px`, căn giữa, bố cục Flexbox dọc (`flex-direction: column`) kết hợp danh sách quyền lợi `flex: 1` giúp 3 nút ở đáy thẳng hàng nhau.
- **Gói nổi bật ở giữa (`<article class="plan hot">` — Pro):** Viền chàm `2px solid #4F46E5`, nhấc cao bằng `transform: translateY(-10px)`, đổ bóng màu `0 18px 40px rgba(79, 70, 229, 0.22)` và nút *“Đăng ký ngay”* nền `#4F46E5` chữ trắng (gồm nội dung cập nhật **Bootstrap 6**).
- **Nhãn gói (`.tag`) & Mức giá (`.price`):** Nhãn viên thuốc bo tròn `999px` (nền `#EEF2FF`, chữ `#4338CA`, `12px`, đậm `700`); mức giá lớn chữ `#1E293B` cỡ `36px` đậm `800` kèm đơn vị `<span>` cỡ `14px` màu `#64748B`.
- **Responsive & Trợ năng:** Dưới `768px`, lưới tự chuyển về 1 cột và bỏ `translateY` của gói **Pro**; hỗ trợ `:focus-visible`, dark mode (`prefers-color-scheme: dark`) và `prefers-reduced-motion`.

---

## 2. Hình minh họa kết quả (Demo)

> Chụp ảnh màn hình kết quả và lưu vào `ex24/images/screenshot.png`.

![Demo kết quả Bài 24 — Bảng giá khoá học 3 gói dịch vụ](images/screenshot.png)

---

## 3. Các tệp chính

```text
ex24/
├── index.html          # Cấu trúc HTML5 ngữ nghĩa: header và lưới 3 thẻ <article class="plan">
├── css/
│   └── style.css       # Biến :root, Grid 3 cột, .plan.hot nổi bật, Flexbox căn đáy nút & responsive 768px
├── images/
│   └── screenshot.png  # Ảnh chụp màn hình demo kết quả (tự lưu sau khi chạy)
└── README.md           # Tài liệu mô tả và kiểm thử bài tập 24
```

---

## 4. Cách chạy & Kiểm thử

### Cách chạy
Mở tệp `ex24/index.html` trực tiếp trên trình duyệt, hoặc mở bằng **VS Code** → bấm **Go Live** (**Live Server**).

### Kịch bản kiểm thử
1. **Bố cục 3 cột trên Desktop (`>= 1024px`):** 3 thẻ **Starter**, **Pro**, **Team** cao bằng nhau, 3 nút (*Bắt đầu*, *Đăng ký ngay*, *Liên hệ*) thẳng hàng tuyệt đối ở đáy dù gói **Pro** có 4 quyền lợi nhiều hơn 2 gói còn lại.
2. **Làm nổi bật gói Pro:** Kiểm tra viền `2px solid #4F46E5`, thẻ nâng lên `translateY(-10px)`, bóng đổ tím mờ `rgba(79, 70, 229, 0.22)`, nội dung có mục **Bootstrap 6** và nút *“Đăng ký ngay”* nền `#4F46E5` chữ trắng.
3. **Responsive (`<= 768px` & `390px`):** Lưới chuyển thành 1 cột dọc, gói **Pro** bỏ `translateY(-10px)` để xếp thẳng hàng đều đặn với 2 gói còn lại, không tràn ngang.

---

## 5. Thông tin sinh viên

- **Sinh viên thực hiện:** Nguyễn Công — Mã SV: `2551260994` — Học phần: CSE122 (Phát triển ứng dụng Web cơ bản).
