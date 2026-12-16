# CSE122 — Phát triển ứng dụng Web cơ bản

<p align="center">
  <img src="https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExYnczd2gxaXllM3RpZXUxOW5ydWlpczdxeDk4OWhmZXhxbmdxNjF0NyZlcD12MV9naWZzX3NlYXJjaCZjdD1n/g9PITEoKDM1Eh1GM36/giphy.gif" alt="CSE122 Banner" width="360" />
</p>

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
└── ex10/
    ├── index.html
    └── css/style.css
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

---

## 5. Thông tin sinh viên (Author / Contact)

- **Họ và tên:** Nguyễn Công (`Cong Nguyen`)
- **Mã sinh viên:** `2551260994`
- **Học phần:** CSE122 — Phát triển ứng dụng Web cơ bản
- **GitHub:** [https://github.com/RikkaNg/cse122-2551260994](https://github.com/RikkaNg/cse122-2551260994)
- ** toi yeu helios: ![hippo](https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExYnczd2gxaXllM3RpZXUxOW5ydWlpczdxeDk4OWhmZXhxbmdxNjF0NyZlcD12MV9naWZzX3NlYXJjaCZjdD1n/g9PITEoKDM1Eh1GM36/giphy.gif)
