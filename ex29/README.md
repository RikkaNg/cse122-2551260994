# Bài 29 (`ex29`) — Bảng kết quả học tập & Phân trang (Bootstrap 6)

## 1. Mô tả bài tập

Giao diện quản trị **“Bảng kết quả học tập”** kết hợp **Tables, Badges & Pagination** của **Bootstrap 6 (`6.0.0-alpha.2`)** (không sử dụng ảnh ngoài):

- **Bố cục thẻ chứa:** Thân trang `body.bg-1.py-7`, nội dung đặt trong `.container > .card.results-card.shadow-sm > .card-body.p-7`.
- **Thanh tiêu đề & huy hiệu học kỳ (`.d-flex.justify-content-between.align-items-center.mb-5`):** Bên trái là `h4.fw-bold.mb-0` (*“Bảng kết quả học tập”*), bên phải là `span.badge.badge-lg.theme-primary` (*“Học kỳ 2 - 2026”*).
- **Bảng dữ liệu đáp ứng (`.table-responsive > table.table.table-striped.table-hover.align-middle`):**
  - Đầu bảng `<thead data-bs-theme="dark">` (thay `.table-dark` ở v6) gồm 6 cột (`#`, `Mã SV`, `Họ và tên`, `Lớp`, `Điểm TB`, `Trạng thái`) đầy đủ `<th scope="col">`.
  - Thân bảng `<tbody>` hiển thị 5 sinh viên với huy hiệu `.badge.theme-success` (*“Đạt”*) và `.badge.theme-warning` (*“Thi lại”*, tự chọn chữ tối tương phản trên nền vàng).
- **Thanh phân trang (`nav[aria-label] > ul.pagination.justify-content-center.mb-0`):** Gồm nút *Trước* (mặc định `.disabled`), trang `1` (mặc định `.active`, `aria-current="page"`), `2`, `3` và *Sau*; tích hợp `js/script.js` chuyển trạng thái `.active` và tự động bật/tắt `.disabled` cho nút *Trước* / *Sau*.

---

## 2. Hình minh họa kết quả (Demo)

> Chụp ảnh màn hình kết quả và lưu vào `ex29/images/screenshot.png`.

![Demo kết quả Bài 29 — Bảng kết quả học tập và Phân trang (Bootstrap 6)](images/screenshot.png)

---

## 3. Các tệp chính

```text
ex29/
├── index.html          # Cấu trúc Bootstrap 6 Card, Table Responsive (thead dark), Badges & Pagination
├── css/
│   └── style.css       # Giới hạn bề rộng thẻ, nowrap giữ cuộn ngang bảng trên mobile, focus-visible & dark mode
├── js/
│   └── script.js       # Chuyển lớp .active khi bấm trang 1–3 hoặc Trước / Sau, đồng bộ aria-current/disabled
├── images/
│   └── screenshot.png  # Ảnh chụp màn hình demo kết quả (tự lưu sau khi chạy)
└── README.md           # Tài liệu mô tả và kiểm thử bài tập 29
```

---

## 4. Cách chạy & Kiểm thử

### Cách chạy
Mở tệp `ex29/index.html` trực tiếp trên trình duyệt (cần kết nối Internet để nạp CDN Bootstrap 6), hoặc mở bằng **VS Code** → bấm **Go Live** (**Live Server**).

### Kịch bản kiểm thử
1. **Desktop (`1280px`):** Tiêu đề và huy hiệu xanh *“Học kỳ 2 - 2026”* nằm cân hai đầu; đầu bảng nền tối chữ trắng; 5 dòng sinh viên xen kẽ màu (`table-striped`), nổi bật khi rê chuột (`table-hover`), huy hiệu *“Đạt”* xanh lá và *“Thi lại”* vàng chữ đen nổi rõ.
2. **Tương tác phân trang:** Bấm lần lượt trang `2`, `3`, `1` và nút *Trước* / *Sau* → lớp `.active` và `aria-current="page"` chuyển đúng trang, nút *Trước* tự khóa ở trang `1` và nút *Sau* tự khóa ở trang `3`.
3. **Responsive (`375px`):** Thu hẹp cửa sổ trình duyệt về `375px` → `.table-responsive` xuất hiện thanh cuộn ngang riêng cho bảng, không làm vỡ hay tràn khung trang.

---

## 5. Thông tin sinh viên

- **Sinh viên thực hiện:** Nguyễn Công — Mã SV: `2551260994` — Học phần: CSE122 (Phát triển ứng dụng Web cơ bản).
