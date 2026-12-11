# GreenWrite 1-1 — Web Gia Sư IELTS Writing

Ứng dụng web gia sư 1-1 theo phong cách Duolingo (tông xanh lá), hỗ trợ cả **chạy trực tiếp trên máy (Python + SQLite)** lẫn **deploy lên Netlify (Netlify Functions + Netlify Database)** hoặc **PythonAnywhere**.

---

## 1. Cách đưa web lên Netlify (Tự động chạy Functions + Database 24/7)

Project đã được tạo sẵn trên tài khoản Netlify của bạn:
- **Tên project:** `greenwrite-ielts-tutor`
- **Trang quản lý:** `https://app.netlify.com/projects/greenwrite-ielts-tutor`
- **Link web sau khi deploy:** `https://greenwrite-ielts-tutor.netlify.app`

Toàn bộ cấu hình Netlify đã có sẵn trong dự án:
- `netlify.toml` (publish `public/`, functions tại `netlify/functions/`)
- `package.json` (`@netlify/database` & `@netlify/functions`)
- `netlify/database/migrations/20261211120000_create_tutor_tables.sql` (tự tạo bảng Postgres + PIN mặc định `1234` khi deploy)
- `netlify/functions/*.mts` (đầy đủ API `/api/health`, `/api/submissions`, `/api/submissions/:id`, `/api/auth/verify`, `/api/auth/pin`)
- `.gitignore` (đã loại trừ `.netlify`, `node_modules/`, `data/`...)

### Các bước deploy:
1. Tạo 1 repository mới trên **GitHub** (có thể đặt Private), rồi upload toàn bộ nội dung thư mục `ielts-writing-tutor` lên repo đó (bỏ qua thư mục `data/` nếu có).
2. Mở trang project Netlify: `https://app.netlify.com/projects/greenwrite-ielts-tutor`
3. Vào **Project configuration -> Build & deploy -> Continuous deployment -> Link repository**, chọn repo GitHub vừa tạo và bấm **Deploy**.
   - Netlify sẽ tự động cài `@netlify/database` + `@netlify/functions`, khởi tạo **Netlify Database (Postgres)**, chạy file SQL migration, build 5 Functions và publish thư mục `public/`.
4. **Kiểm tra quyền truy cập cho học sinh (quan trọng):**
   - Trong trang project Netlify, vào **Project configuration -> Access & security -> Visitor access**. Nếu project đang bật yêu cầu đăng nhập Netlify SSO (`Team login`), hãy đổi về **Public** (hoặc dùng Password protection nếu muốn bảo vệ cả trang) để học sinh mở link ở nhà không bị hỏi tài khoản Netlify.
5. Sau khi site lên mạng, vào mục **Chữa bài (Gia sư)** -> nhập PIN mặc định `1234` -> bấm **🔑 Đổi PIN** ngay để bảo mật.

---

## 2. Cách chạy trực tiếp trên máy tính Windows

1. Nháy đúp vào file `start.bat` (hoặc chạy `python server.py` trong thư mục dự án).
2. Mở trình duyệt tại: `http://localhost:8000`
3. Mã PIN gia sư mặc định: **`1234`** (dữ liệu lưu cục bộ tại `data/tutor.db`).

---

## 3. Cách đưa web lên PythonAnywhere (Tùy chọn thay thế)

`server.py` cũng đã viết sẵn theo chuẩn **WSGI** (`application`) kèm mẫu `wsgi_pythonanywhere.py` nếu bạn muốn host trên PythonAnywhere với SQLite `data/tutor.db`.
