# CSE122 — Phát triển ứng dụng Web cơ bản

## 1. Giới thiệu (Description)

Repository lưu trữ các bài tập thực hành HTML5 & CSS3 của học phần **Phát triển ứng dụng Web cơ bản (CSE122)**. Mỗi bài tập tập trung vào một nhóm kỹ thuật cốt lõi như định dạng văn bản, bố cục `float` / Flexbox / CSS Grid, bảng dữ liệu ngữ nghĩa và thiết kế responsive.

### Danh sách bài tập

| Thư mục | Chủ đề | Trọng tâm kỹ thuật |
| :--- | :--- | :--- |
| `ex01/` | Bốn mùa | Cấu trúc HTML5 cơ bản, căn giữa khối, đường kẻ ngang `<hr>` |
| `ex02/` | Tour du lịch Trung Hoa | Nền `linear-gradient`, `float: right`, `text-shadow`, căn đều `justify` |
| `ex03/` | Vịnh Hạ Long | Hộp sapo, Drop Cap (`::first-letter`), ảnh nổi cạnh văn bản |
| `ex04/` | Đà Nẵng – Thành phố đáng sống | Banner ảnh, Drop Cap, dải băng tiêu đề phụ, hiệu ứng `transform` |
| `ex05/` | Công ty Hoa tươi Nhân Ái | Bố cục 2 cột bằng CSS Grid, danh sách `<ul>` (`square` / `circle`) |
| `ex06/` | Các món ngon Hà Nội | Bảng dữ liệu ngữ nghĩa (`<thead>`, `<tbody>`, `scope="col"`), zebra striping |
| `ex07/` | Khuyến mãi dầu gội Double Rich | Dải tiêu đề kép, Grid 2 cột có vạch phân cách (`1fr 1px 1fr`), ảnh `float: right` |
| `ex08/` | Cổng thông tin "Ai? Cái gì? Ở đâu?" | Bố cục CSS Grid Areas (`header`, `sidebar`, `main`), điều hướng neo `#id`, Flexbox bài viết |
| `ex09/` | Hồ sơ cá nhân trực tuyến (CV Online) | Thẻ CV 2 cột (`280px 1fr`), Initials Avatar tròn (`border-radius: 50%`), thẻ kỹ năng viên thuốc (`999px`) |
| `ex10/` | Biểu mẫu liên hệ trực tuyến | Biểu mẫu `<form>`, `<label for>` + `<input id>`, `<select>`, `<textarea>`, checkbox, nút submit/reset, lưới 2 cột |
| `ex11/` | Thư viện ảnh Việt Nam | Cặp thẻ `<figure>` / `<figcaption>`, lưới 3 cột (`repeat(3, 1fr)`), `object-fit: cover` trên nền tối `#0f172a` |
| `ex12/` | Ứng dụng in lịch tờ (Lịch bloc) | `new Date(y, m - 1, d)`, `Intl.DateTimeFormat('vi-VN')`, lời chào theo giờ, `submit` + `preventDefault()` |
| `ex13/` | Đồng hồ điện tử LED 7 thanh | Tách chữ số `Math.floor(n / 10)` & `n % 10`, ánh xạ ảnh GIF `00.gif`–`09.gif`, `setInterval(1000)` |
| `ex14/` | 6 kỳ quan thiên nhiên Việt Nam | Kết xuất lưới thẻ 3 cột từ mảng dữ liệu JS qua `DocumentFragment`, viền nhấn ảnh `3px solid #2E7D32` |
| `ex15/` | Máy tính bỏ túi (Calculator) | Bàn phím lưới 4×5 (`span 2` cho phím `0`), bộ phân tích biểu thức toán học an toàn không dùng `eval()`, phím tắt |
| `ex16/` | Danh sách việc cần làm (To-do List) | Mảng trạng thái `todos`, thêm/xóa/đánh dấu hoàn thành bằng DOM API & Event Delegation, bộ đếm tự động |

---

## 2. Cấu trúc thư mục (Directory Structure)

```text
cse122-2551260994/
├── README.md
├── .gitignore
├── ex01/
│   ├── index.html
│   └── css/
│       └── style.css
├── ex02/
│   ├── index.html
│   ├── css/style.css
│   └── images/
├── ex03/
│   ├── index.html
│   ├── css/style.css
│   └── images/
├── ex04/
│   ├── index.html
│   ├── css/style.css
│   └── images/
├── ex05/
│   ├── index.html
│   ├── css/style.css
│   └── images/
├── ex06/
│   ├── index.html
│   ├── css/style.css
│   └── images/
├── ex07/
│   ├── index.html
│   ├── css/style.css
│   └── images/
├── ex08/
│   ├── index.html
│   ├── css/style.css
│   └── images/
├── ex09/
│   ├── index.html
│   └── css/style.css
├── ex10/
│   ├── index.html
│   └── css/style.css
├── ex11/ – ex16/
│   ├── index.html
│   ├── css/style.css
│   ├── js/script.js          # (từ ex12 trở đi)
│   ├── images/               # (khi bài có ảnh)
│   └── README.md             # (từ ex12 trở đi)
└── screenshots/              # Ảnh chụp màn hình demo Desktop & Mobile
```

---

## 3. Cài đặt & Cách chạy (Installation & Usage)

### Cách 1: Clone repository về máy

```bash
git clone https://github.com/RikkaNg/cse122-2551260994.git
cd cse122-2551260994
```

### Cách 2: Mở xem trực tiếp trên trình duyệt

1. Mở thư mục bài tập cần xem (ví dụ `ex06/`).
2. Nhấp đúp vào tệp `index.html`, hoặc mở thư mục bằng **VS Code** và bấm **Go Live** (tiện ích **Live Server**).

---

## 4. Ảnh minh họa kết quả (Demo)

> Cập nhật ảnh chụp màn hình từng bài vào thư mục `docs/` hoặc `screenshots/` và gắn link bên dưới khi hoàn thiện:
>
> - `ex01` – Bốn mùa
> - `ex02` – Tour du lịch Trung Hoa
> - `ex03` – Vịnh Hạ Long
> - `ex04` – Đà Nẵng – Thành phố đáng sống
> - `ex05` – Công ty Hoa tươi Nhân Ái
> - `ex06` – Các món ngon Hà Nội
> - `ex07` – Khuyến mãi dầu gội Double Rich
> - `ex08` – Cổng thông tin "Ai? Cái gì? Ở đâu?"
> - `ex09` – Hồ sơ cá nhân trực tuyến (CV Online)
> - `ex10` – Biểu mẫu liên hệ trực tuyến
> - `ex11` – Thư viện ảnh Việt Nam
> - `ex12` – Ứng dụng in lịch tờ theo Ngày – Tháng – Năm
> - `ex13` – Đồng hồ điện tử LED 7 thanh
> - `ex14` – 6 kỳ quan thiên nhiên Việt Nam
> - `ex15` – Máy tính bỏ túi (Calculator)
> - `ex16` – Danh sách việc cần làm (To-do List)

---

## 5. Kiểm thử & Nguồn tài nguyên (Testing & License)

- **Kiểm thử giao diện & responsive:** Mở từng bài `exXX/index.html` bằng Live Server, kiểm tra cả màn hình máy tính (`>= 1024px`) và điện thoại (`390px`), xác nhận không có lỗi đỏ trong DevTools Console (F12).
- **Nguồn tài nguyên & Giấy phép:** Hình ảnh sử dụng trong các bài tập lấy từ bộ tài liệu thực hành học phần CSE122 (chỉ phục vụ mục đích học tập, phi thương mại). Mã nguồn bài làm phát hành theo giấy phép MIT cho mục đích học tập.

---

## 6. Thông tin sinh viên (Author / Contact)

- **Họ và tên:** Nguyễn Công (`Cong Nguyen`)
- **Mã sinh viên:** `2551260994`
- **Học phần:** CSE122 — Phát triển ứng dụng Web cơ bản
- **GitHub:** [https://github.com/RikkaNg/cse122-2551260994](https://github.com/RikkaNg/cse122-2551260994)
