# Bài 15 (`ex15`) — Máy tính bỏ túi (Calculator)

## 1. Mô tả bài tập

Ứng dụng **máy tính bỏ túi** hoạt động thực tế bằng **HTML5, CSS3 và JavaScript thuần** (không dùng ảnh ngoài, không dùng `eval()`):

- **Vỏ máy tính:** Rộng `320px`, nền `#111827`, bo góc `16px`, đổ bóng `0 20px 50px rgba(0, 0, 0, 0.5)`.
- **Màn hình hiển thị:** Nền xanh rêu tối `#022C22`, chữ xanh lá sáng `#4ADE80`, phông `Courier New` (monospace), căn phải gồm 2 dòng (biểu thức phía trên, kết quả cỡ lớn `34px` phía dưới).
- **Bàn phím lưới 4 cột × 5 hàng (`repeat(4, 1fr)`, `gap: 9px`):**
  - Phím số `0–9` và `.` nền `#25313F` (phím `0` chiếm 2 cột bằng `grid-column: span 2`).
  - Phím phép tính `+`, `−`, `×`, `÷`, `%`, `( )` nền `#0D6EFD`.
  - Phím `C` xóa màn hình nền `#DC2626` và phím `=` tính kết quả nền `#16A34A`.
- **An toàn & Tối ưu:**
  - Dùng **Recursive Descent Parser** tự viết để tính biểu thức đúng thứ tự ưu tiên phép toán, ngoặc đơn, dấu âm và phần trăm — **không dùng `eval()` / `new Function()`**.
  - Gắn duy nhất 1 sự kiện `click` qua **Event Delegation** trên `.keypad`, hỗ trợ nhập trực tiếp từ bàn phím vật lý (`0–9`, `+ - * / %`, `Enter`, `Backspace`, `Escape`).

---

## 2. Hình minh họa kết quả (Demo)

![Demo kết quả Bài 15 — Máy tính bỏ túi](images/screenshot.png)

---

## 3. Các tệp chính

```text
ex15/
├── index.html          # Cấu trúc HTML5 ngữ nghĩa: màn hình 2 dòng & bàn phím lưới 4×5
├── css/
│   └── style.css       # Biến :root, lưới 4 cột, span 2 cho nút 0, focus-visible & responsive
├── js/
│   └── script.js       # Bộ phân tích biểu thức an toàn (không eval), event delegation & phím tắt
├── images/
│   └── screenshot.png  # Ảnh chụp màn hình kết quả bài làm
└── README.md           # Tài liệu mô tả bài tập 15
```

---

## 4. Cách chạy & Kiểm thử

### Cách chạy
Mở tệp `ex15/index.html` trực tiếp trên trình duyệt, hoặc mở bằng **VS Code** → bấm **Go Live** (**Live Server**).

### Kịch bản kiểm thử
1. **Thứ tự ưu tiên phép tính:** Nhập `12 + 8 × 3` → bấm `=` → hiển thị `36`.
2. **Ngoặc đơn & số thập phân:** Nhập `(12 + 8) × 3` → `60`; `0.1 + 0.2` → `0.3` (không bị sai số dấu phẩy động `0.30000000000000004`).
3. **Phần trăm & chia cho 0:** Nhập `200 × 15%` → `30`; nhập `10 ÷ 0` → báo `Lỗi: Chia 0`.
4. **Phím `C` và bàn phím vật lý:** Bấm `C` hoặc `Escape` xóa sạch về `0`; nhập trực tiếp bằng phím số + `Enter`.

---

## 5. Thông tin sinh viên

- **Sinh viên thực hiện:** Nguyễn Công — Mã SV: `2551260994` — Học phần: CSE122 (Phát triển ứng dụng Web cơ bản).
