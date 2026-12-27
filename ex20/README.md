# Bài 20 (`ex20`) — Ứng dụng thử nghiệm 13 hiệu ứng ảnh CSS3 Filter & Transform

## 1. Mô tả bài tập

Trang web nâng cấp bài tập hiệu ứng ảnh từ IE Filter cũ sang chuẩn **CSS3 Filter, CSS3 Transform và SVG Filter** hiện đại:

- **Khung trưng bày ảnh (`.photo-frame`):** Căn giữa trên nền tối, nền khung `#1C2226`, bo góc `12px`, hiển thị ảnh `images/hoahong.gif` và dòng chữ nghệ thuật in nghiêng *“Special For You”* phủ ánh kim chuyển sắc vàng bằng `linear-gradient` + `background-clip: text`.
- **Thanh điều khiển 13 hiệu ứng (`.effect-controls`):**
  1. **Gray:** `filter: grayscale(1)` *(mặc định được chọn khi mở trang)*.
  2. **Xray:** `filter: invert(1) grayscale(1)`.
  3. **Invert:** `filter: invert(1)`.
  4. **FlipH:** `transform: scaleX(-1)`.
  5. **FlipV:** `transform: scaleY(-1)`.
  6. **Glow:** `filter: drop-shadow(0 0 14px #FFD700)`.
  7. **Shadow:** `filter: drop-shadow(6px 6px 8px rgba(0, 0, 0, 0.75))`.
  8. **Bold Shadow:** `filter: drop-shadow(6px 6px 0 rgba(0, 0, 0, 0.9))`.
  9. **DropShadow:** `filter: drop-shadow(12px 12px 14px rgba(0, 0, 0, 0.85))`.
  10. **Blur:** `filter: blur(3px)`.
  11. **Wave:** `filter: url(#song)` (`<feTurbulence>` + `<feDisplacementMap>`) kết hợp `transform: skewX(6deg)`.
  12. **Mask:** `filter: contrast(1.8) brightness(0.85)`.
  13. **Alpha:** `filter: opacity(0.4)`.
- **Tương tác mượt & Trợ năng:** Dùng **Event Delegation** (1 listener duy nhất), nút đang chọn sáng màu xanh `#0D6EFD` (`aria-pressed="true"`), ảnh chuyển đổi hiệu ứng mượt qua `transition`, kèm vùng thông báo `aria-live="polite"`, `:focus-visible`, `prefers-color-scheme: dark`, `prefers-reduced-motion` và responsive dưới `600px`.

---

## 2. Hình minh họa kết quả (Demo)

> Lưu ảnh hoa hồng vào `ex20/images/hoahong.gif` và ảnh chụp màn hình kết quả vào `ex20/images/screenshot.png`.

![Demo kết quả Bài 20 — 13 hiệu ứng ảnh CSS3 Filter và Transform](images/screenshot.png)

---

## 3. Các tệp chính

```text
ex20/
├── index.html          # Khung ảnh, bộ lọc SVG <filter id="song"> và thanh 13 nút hiệu ứng
├── css/
│   └── style.css       # Biến :root, chữ ánh kim background-clip: text, 13 class hiệu ứng & responsive
├── js/
│   └── script.js       # Event Delegation chuyển đổi 13 hiệu ứng và đồng bộ trạng thái active/aria-pressed
├── images/
│   ├── hoahong.gif     # Ảnh hoa hồng (từ bộ tài liệu thực hành)
│   └── screenshot.png  # Ảnh chụp màn hình demo kết quả (tự lưu sau khi chạy)
└── README.md           # Tài liệu mô tả và kiểm thử bài tập 20
```

---

## 4. Cách chạy & Kiểm thử

### Cách chạy
1. Chép ảnh `hoahong.gif` vào thư mục `ex20/images/hoahong.gif`.
2. Mở tệp `ex20/index.html` trực tiếp trên trình duyệt, hoặc mở bằng **VS Code** → bấm **Go Live** (**Live Server**).

### Kịch bản kiểm thử
1. **Trạng thái mặc định:** Nút **Gray** sáng màu xanh `#0D6EFD`, ảnh hiển thị đen trắng `grayscale(1)`, chữ *“Special For You”* in nghiêng ánh kim chuyển sắc.
2. **Kiểm tra đủ 13 hiệu ứng:** Lần lượt bấm từng nút từ **Gray** đến **Alpha** → nút bấm sáng xanh, nút cũ tắt sáng, ảnh đổi hiệu ứng mượt (đặc biệt kiểm tra **FlipH/FlipV** lật trục, **Glow** phát sáng vàng, **Wave** gợn sóng từ SVG `#song`, **Alpha** mờ 40%).
3. **Điều hướng bàn phím & Responsive:** Dùng phím `Tab` + `Enter`/`Space` chuyển hiệu ứng; thu nhỏ trình duyệt về `390px` → các nút tự xuống hàng gọn gàng, không tràn ngang.

---

## 5. Nguồn tài nguyên & Thông tin sinh viên

- **Tài nguyên hình ảnh:** `hoahong.gif` lấy từ bộ tài liệu thực hành học phần CSE122 (chỉ sử dụng cho mục đích học tập, phi thương mại).
- **Sinh viên thực hiện:** Nguyễn Công — Mã SV: `2551260994` — Học phần: CSE122 (Phát triển ứng dụng Web cơ bản).
