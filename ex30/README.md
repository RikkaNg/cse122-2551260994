# Bài 30 (`ex30`) — Bảng điều khiển quản trị Admin Dashboard (Bootstrap 6)

## 1. Mô tả bài tập

Giao diện **“Bảng điều khiển quản trị — CSE.TLU Admin”** toàn màn hình khép lại 30 bài thực hành Web, kết hợp các thành phần **Sidebar, Stat Cards, Progress & List Group** của **Bootstrap 6 (`6.0.0-alpha.2`)** (không dùng ảnh ngoài):

- **Khung toàn màn hình:** `body.bg-1`, `.container-fluid.px-0 > .row.g-0.min-vh-100` giúp thanh bên và vùng nội dung chính dính sát nhau không khe hở và trải đủ chiều cao màn hình.
- **Thanh bên trái (`aside.sidebar.bg-inverse.fg-white.p-5`, rộng `230px`):** Tiêu đề `h5.fw-bold.border-bottom.pb-3` (*CSE.TLU Admin*) và menu dọc `ul.nav.flex-column.gap-1.mt-5` với 4 mục `a.nav-link.w-100.justify-content-start`: *Tổng quan* (`.active.bg-primary.fg-white.rounded`, `aria-current="page"`), *Sinh viên*, *Bài tập*, *Báo cáo* (`.fg-white.fg-opacity-50`).
- **Khu vực nội dung chính (`main.col.p-7`):**
  - **Thanh tiêu đề:** `h3.fw-bold.mb-0` (*“Bảng điều khiển học phần Web”*) và nút `button.btn-solid.theme-primary.btn-sm` (*“+ Thêm bài tập”*).
  - **Hàng 4 thẻ chỉ số KPI (`.row.g-5.mb-7` + `4 × .md:col-3`):** Mỗi thẻ `.card.shadow-sm.border-0.h-100` gồm nhãn `.fg-3.text-sm`, số liệu `h3.fw-bold.fg-*.mb-0` và thanh tiến độ `.progress` cao `6px` (`--bs-progress-height: 6px`, `role="progressbar"`, `aria-valuenow`):
    - **Sinh viên:** `128` (`.fg-primary`, `80%`)
    - **Đã nộp:** `96` (`.fg-success`, `75%`)
    - **Chưa nộp:** `32` (`.fg-warning`, `25%`)
    - **Điểm TB:** `7.8` (`.fg-danger`, `78%`)
  - **Khối Tiến độ theo chương (`.card.shadow-sm.border-0`):** `.card-header.bg-white.fw-bold` (*“Tiến độ theo chương”*) và `ul.list-group.list-group-flush` 4 dòng kèm huy hiệu `.badge.theme-success` / `.theme-primary` / `.theme-info` / `.theme-warning`.

---

## 2. Hình minh họa kết quả (Demo)

> Chụp ảnh màn hình kết quả và lưu vào `ex30/images/screenshot.png`.

![Demo kết quả Bài 30 — Bảng điều khiển quản trị Admin Dashboard (Bootstrap 6)](images/screenshot.png)

---

## 3. Các tệp chính

```text
ex30/
├── index.html          # Bố cục toàn màn hình Bootstrap 6: Sidebar, Header, 4 thẻ KPI Progress & List Group 4 chương
├── css/
│   └── style.css       # Sidebar cố định 230px, --bs-progress-height: 6px, focus-visible, dark mode & responsive
├── images/
│   └── screenshot.png  # Ảnh chụp màn hình demo kết quả (tự lưu sau khi chạy)
└── README.md           # Tài liệu mô tả và kiểm thử bài tập 30
```

---

## 4. Cách chạy & Kiểm thử

### Cách chạy
Mở tệp `ex30/index.html` trực tiếp trên trình duyệt (cần kết nối Internet để nạp CDN Bootstrap 6), hoặc mở bằng **VS Code** → bấm **Go Live** (**Live Server**).

### Kịch bản kiểm thử
1. **Desktop (`>= 1024px`):** Thanh bên tối rộng cố định `230px` sát cạnh trái, kéo hết chiều cao `100vh`; vùng nội dung chính hiển thị 4 thẻ KPI trên 1 hàng (`md:col-3`) với thanh tiến độ cao `6px` đúng tỉ lệ `80% / 75% / 25% / 78%`, bên dưới là danh sách 4 chương kèm 4 màu huy hiệu đúng đặc tả.
2. **Liên kết điều hướng:** Bấm thử các mục trong Sidebar → cuộn đúng tới khu vực tương ứng (`#tong-quan`, `#kpi-thong-ke`, `#tien-do-chuong`), không có liên kết chết.
3. **Responsive (`< 768px` & `390px`):** Sidebar tự giãn 100% lên phía trên vùng nội dung chính, 4 thẻ KPI xếp thành 1 cột dọc gọn gàng, không tràn ngang.

---

## 5. Thông tin sinh viên

- **Sinh viên thực hiện:** Nguyễn Công — Mã SV: `2551260994` — Học phần: CSE122 (Phát triển ứng dụng Web cơ bản).
