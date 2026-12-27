# Bài 22 (`ex22`) — Chế độ Sáng / Tối với biến CSS & Toggle Switch

## 1. Mô tả bài tập

Trang web minh họa kỹ thuật **Dark / Light Theme** hiện đại bằng **CSS Custom Properties (`:root`)**, **Toggle Switch** và hiệu ứng chuyển màu mượt `transition` (không dùng ảnh ngoài):

- **Hệ thống 5 biến màu ngữ nghĩa:**
  - **Chế độ Sáng (`:root`):** `--color-bg: #FFFFFF`, `--color-text: #0F172A`, `--color-card: #F1F5F9`, `--color-border: #E2E8F0`, `--color-accent: #2563EB`.
  - **Chế độ Tối (`body.dark-theme`):** `--color-bg: #0F172A`, `--color-text: #E2E8F0`, `--color-card: #1E293B`, `--color-border: #334155`, `--color-accent: #60A5FA`.
- **Thanh đầu trang (`.top-bar`):** Căn hai đầu bằng Flexbox gồm tiêu đề *“Chế độ Tối / Sáng”* và nút gạt viên thuốc `.theme-switch` (`64px × 32px`, `border-radius: 999px`) có chấm tròn trắng `::after` trượt mượt bằng `transform: translateX(32px)`.
- **3 thẻ nội dung (`<article class="info-card">`):** Nền `var(--color-card)`, viền `1px solid var(--color-border)`, bo góc `10px`, `padding: 18px 20px`, `transition` `0.3s` giải thích Biến CSS, Chuyển đổi bằng JavaScript và Chuyển màu mượt, kèm dòng trạng thái hiện tại ở `<footer>`.
- **Trợ năng & Trải nghiệm:** Nút gạt dùng `role="switch"` + `aria-checked`, dòng trạng thái dùng `aria-live="polite"`, ghi nhớ chế độ đã chọn qua `localStorage`, đồng bộ mặc định với `prefers-color-scheme: dark`, hỗ trợ `:focus-visible`, `prefers-reduced-motion` và responsive dưới `560px`.

---

## 2. Hình minh họa kết quả (Demo)

> Chụp ảnh màn hình kết quả và lưu vào `ex22/images/screenshot.png`.

![Demo kết quả Bài 22 — Chế độ Sáng / Tối với biến CSS và nút gạt](images/screenshot.png)

---

## 3. Các tệp chính

```text
ex22/
├── index.html          # Cấu trúc HTML5 ngữ nghĩa: top-bar có nút switch, 3 thẻ article & footer trạng thái
├── css/
│   └── style.css       # 5 biến màu :root & body.dark-theme, nút gạt ::after translateX, transition & responsive
├── js/
│   └── script.js       # Bật/tắt .dark-theme, đồng bộ aria-checked, cập nhật trạng thái & lưu localStorage
├── images/
│   └── screenshot.png  # Ảnh chụp màn hình demo kết quả (tự lưu sau khi chạy)
└── README.md           # Tài liệu mô tả và kiểm thử bài tập 22
```

---

## 4. Cách chạy & Kiểm thử

### Cách chạy
Mở tệp `ex22/index.html` trực tiếp trên trình duyệt, hoặc mở bằng **VS Code** → bấm **Go Live** (**Live Server**).

### Kịch bản kiểm thử
1. **Chuyển đổi chế độ Sáng ↔ Tối:** Bấm nút gạt ở góc phải → chấm tròn trắng trượt mượt sang phải/trái (`translateX(32px)`), toàn bộ nền trang, 3 thẻ nội dung, viền, tiêu đề và dòng trạng thái cuối trang đổi màu mượt không bị giật.
2. **Dòng trạng thái:** Kiểm tra dòng cuối trang đổi đúng giữa *“Đây là giao diện ở chế độ TỐI (đang bật).”* và *“Đây là giao diện ở chế độ SÁNG (mặc định).”*.
3. **Ghi nhớ trạng thái & Bàn phím:** Bấm `F5` tải lại trang → giữ nguyên chế độ vừa chọn; dùng `Tab` + `Space`/`Enter` để gạt nút bằng bàn phím.
4. **Responsive:** Thu nhỏ cửa sổ xuống `390px` → tiêu đề, nút gạt và 3 thẻ nội dung hiển thị gọn gàng, không tràn ngang.

---

## 5. Thông tin sinh viên

- **Sinh viên thực hiện:** Nguyễn Công — Mã SV: `2551260994` — Học phần: CSE122 (Phát triển ứng dụng Web cơ bản).
