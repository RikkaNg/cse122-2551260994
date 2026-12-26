# Bài 16 (`ex16`) — Ứng dụng Danh sách việc cần làm (To-do List)

## 1. Mô tả bài tập

Ứng dụng **Danh sách việc cần làm (To-do List)** tương tác hoàn toàn bằng **HTML5, CSS3 và JavaScript thuần** (không dùng ảnh ngoài):

- **Thanh tiêu đề `<header>`:** Nền tím đậm `#6D28D9`, chữ trắng, `padding: 18px 24px`.
- **Thanh nhập liệu `<form>`:** Ô `<input>` giãn hết chiều rộng (`flex: 1`) và nút **Thêm** (`#6D28D9`), hỗ trợ tự động cả phím `Enter` và click chuột; sau khi thêm tự xóa trắng và focus lại ô nhập.
- **Danh sách công việc `<ul>`:** Mỗi mục `<li>` có đường viền dưới nét đứt `1px dashed #EDE9FE`, ô đánh dấu vuông bo góc + tên công việc (bấm vào để bật/tắt trạng thái `.done` — tô nền `#6D28D9`, gạch ngang `line-through`, chữ `#9CA3AF`) và nút **Xoá** (`#FDE2E2` / `#B91C1C`).
- **Bộ đếm tự động `<footer>`:** Tự động cập nhật *"Còn X việc chưa hoàn thành"* sau mọi thao tác thêm, xóa hoặc đánh dấu.
- **Tối ưu & Trợ năng:** Quản lý mảng trạng thái `todos`, kết xuất qua `DocumentFragment` + `replaceChildren()` + `textContent` (an toàn XSS), dùng **Event Delegation** (1 listener duy nhất cho cả danh sách), hỗ trợ điều hướng bàn phím (`<button>`, `aria-pressed`, `:focus-visible`), dark mode, `prefers-reduced-motion` và responsive.

---

## 2. Hình minh họa kết quả (Demo)

![Demo kết quả Bài 16 — Danh sách việc cần làm](images/screenshot.png)

---

## 3. Các tệp chính

```text
ex16/
├── index.html          # Cấu trúc HTML5 ngữ nghĩa: header, form nhập liệu, danh sách ul & footer đếm việc
├── css/
│   └── style.css       # Biến :root, giao diện tím #6D28D9, trạng thái .done, dark mode & responsive
├── js/
│   └── script.js       # Mảng trạng thái todos, thêm/xóa/toggle bằng DOM API & Event Delegation
├── images/
│   └── screenshot.png  # Ảnh chụp màn hình kết quả bài làm
└── README.md           # Tài liệu mô tả bài tập 16
```

---

## 4. Cách chạy & Kiểm thử

### Cách chạy
Mở tệp `ex16/index.html` trực tiếp trên trình duyệt, hoặc mở bằng **VS Code** → bấm **Go Live** (**Live Server**).

### Kịch bản kiểm thử
1. **Trạng thái ban đầu:** Hiển thị 3 công việc mẫu (1 việc đã hoàn thành gạch ngang, 2 việc chưa xong) và dòng *"Còn 2 việc chưa hoàn thành"*.
2. **Thêm việc mới:** Nhập tên công việc rồi nhấn `Enter` hoặc bấm **Thêm** → việc mới xuất hiện ở cuối danh sách, ô nhập tự xóa trắng, số việc chưa hoàn thành tăng thêm 1.
3. **Đánh dấu hoàn thành:** Bấm vào ô vuông hoặc tên công việc → bật/tắt trạng thái `.done` và cập nhật bộ đếm ngay lập tức.
4. **Xóa công việc:** Bấm **Xoá** → công việc biến mất và bộ đếm tự cập nhật; khi xóa hết sẽ hiện dòng *"Chưa có công việc nào."*.

---

## 5. Thông tin sinh viên

- **Sinh viên thực hiện:** Nguyễn Công — Mã SV: `2551260994` — Học phần: CSE122 (Phát triển ứng dụng Web cơ bản).
