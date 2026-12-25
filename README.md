# Chinh phục thuốc YHCT cùng Ngọc — GitHub Pages

Website hiện tại: https://hocthuocvui.github.io/hocthuocvui/

Bản xuất từ website phiên bản 10 (25/12/2026). Toàn bộ mã HTML, CSS, JavaScript, ảnh mẫu, phông chữ và dữ liệu gốc được giữ nguyên. Không cần cài Node.js, chạy build, API key hoặc tài khoản ChatGPT để sử dụng.

## Đăng website lên GitHub Pages

1. Đăng nhập https://github.com/new và tạo repository tên `hocthuocvui`. GitHub Free hỗ trợ Pages với repository công khai; chỉ công khai nội dung bạn đồng ý chia sẻ.
2. Giải nén file ZIP. Đưa **toàn bộ nội dung bên trong** thư mục giải nén (index.html, các file .js, style.css, images/, fonts/, .nojekyll, README.md) vào thư mục gốc repository. Không đưa nguyên file ZIP lên. Có thể dùng GitHub Desktop hoặc tải qua giao diện GitHub (chia thành nhiều lượt nếu vượt giới hạn 100 file/lượt; giữ nguyên cấu trúc thư mục).
3. Commit/push lên nhánh `main`.
4. Trong repository chọn **Settings → Pages → Build and deployment → Deploy from a branch**. Chọn nhánh **main**, thư mục **/(root)** rồi bấm **Save**. Đợi Github thông báo triển khai thành công.
5. Mở địa chỉ được GitHub hiển thị. Với repository trên, địa chỉ thông thường là `https://hocthuocvui.github.io/hocthuocvui/`.

Hướng dẫn chính thức: https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site

### Thử trên máy trước khi đăng (không bắt buộc)

Tại thư mục đã giải nén, nếu máy có Python, chạy `python -m http.server 8000` rồi mở http://localhost:8000/. Không nên mở trực tiếp index.html bằng file:// vì trình duyệt có thể chặn lưu trữ hoặc tải ảnh.

## Di chuyển dữ liệu và tiến độ cá nhân

Dữ liệu do Ngọc bổ sung và lịch sử học không ở trong mã nguồn; chúng nằm trong IndexedDB trên từng trình duyệt và từng địa chỉ web.

- Mở website cũ tại https://ban-thao-cua-ngoc.easymango8192.chatgpt.site/#settings.
- Vào **Dữ liệu & sao lưu → Tải JSON**. Lưu file JSON ở nơi riêng tư, không đẩy lên repository công khai.
- Khi website GitHub Pages đã chạy, mở **Dữ liệu & sao lưu → Gộp dữ liệu** và chọn file JSON. Với website mới trống hoặc muốn thay toàn bộ dữ liệu, dùng **Khôi phục toàn bộ**.
- Kiểm tra ảnh, ghi chú và tiến độ sau khi nhập. Xuất JSON định kỳ, đặc biệt trước khi đổi thiết bị hoặc xóa dữ liệu trình duyệt.

Website GitHub Pages và website ChatGPT cũ là hai bản riêng biệt. Kho dữ liệu học trên GitHub Pages được cập nhật từ Drive qua lịch đồng bộ mỗi giờ; dữ liệu và tiến độ cá nhân vẫn chỉ nằm trên trình duyệt. Thay đổi nội dung học trong web sẽ lưu trên trình duyệt chứ không tự ghi vào repository. Cập nhật mã nguồn: commit/push các file đã sửa lên GitHub. Mọi dữ liệu học chỉ nhằm mục đích ôn tập; mục thiếu giữ nguyên, không tự điền.

Bản xuất này không chứa mã truy cập Git hoặc cấu hình hosting ChatGPT.
