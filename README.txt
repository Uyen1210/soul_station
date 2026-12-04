# SOUL STATION - WEBSITE QUẢN LÝ VÀ TRA CỨU SÁCH

# 1. GIỚI THIỆU DỰ ÁN
Soul Station là dự án xây dựng website hỗ trợ quản lý và tra cứu thông tin sách. Hệ thống được phát triển nhằm tạo ra một không gian đọc sách trực tuyến với giao diện đơn giản, thân thiện và dễ sử dụng.
Dự án được thực hiện nhằm vận dụng kiến thức về phát triển ứng dụng web, xây dựng giao diện người dùng, xử lý dữ liệu và kết nối cơ sở dữ liệu.

# 2. CÔNG NGHỆ SỬ DỤNG
- Backend: PHP, Laravel 12
- Frontend: HTML, CSS, JavaScript
- Database: MySQL
- Công cụ phát triển: Visual Studio Code
- Môi trường chạy: XAMPP
- Quản lý mã nguồn: Git, GitHub

# 3. CÁC CHỨC NĂNG CHÍNH
- Hiển thị danh sách sách trên trang chủ.
- Tra cứu và tìm kiếm sách thông qua từ khóa.
- Hỗ trợ tìm kiếm thông tin sách dựa trên dữ liệu liên quan như tên sách, tác giả hoặc thể loại.
- Quản lý thông tin người dùng và xác thực tài khoản.
- Cung cấp các liên kết đến khu vực hồ sơ cá nhân và lịch sử hoạt động đối với người dùng đã đăng nhập.
- Hiển thị giao diện trực quan, hỗ trợ người dùng thao tác thuận tiện.


# 4. HƯỚNG DẪN CÀI ĐẶT
Yêu cầu môi trường:
- PHP >= 8.2
- Composer
- Node.js và NPM
- MySQL
- XAMPP (hoặc môi trường tương đương)

Bước 1: Clone dự án từ GitHub

git clone https://github.com/Uyen1210/soul_station.git

cd soul_station

Bước 2: Cài đặt các thư viện cần thiết

composer install

npm install

Bước 3: Tạo file cấu hình môi trường

Sao chép file .env.example thành .env.

Mở file .env và cấu hình kết nối cơ sở dữ liệu:

DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=soul_station
DB_USERNAME=root
DB_PASSWORD=

Lưu ý: Tạo database có tên soul_station trong phpMyAdmin trước khi tiếp tục. Điều chỉnh thông tin kết nối nếu môi trường của bạn sử dụng cấu hình khác.

Bước 4: Tạo Application Key

php artisan key:generate

Bước 5: Khởi tạo cơ sở dữ liệu

php artisan migrate

Bước 6: Chạy dự án

Mở terminal thứ nhất:

php artisan serve

Mở terminal thứ hai:

npm run dev

Truy cập website tại:

http://127.0.0.1:8000

# 5. MỤC TIÊU HỌC TẬP
Thông qua dự án Soul Station, người thực hiện có cơ hội:
- Tìm hiểu và thực hành xây dựng ứng dụng web với Laravel.
- Làm quen với mô hình MVC trong phát triển phần mềm.
- Thực hành thiết kế và kết nối cơ sở dữ liệu MySQL.
- Xây dựng chức năng tìm kiếm và xử lý dữ liệu.
- Tìm hiểu quy trình quản lý mã nguồn bằng Git và GitHub.

# 6. THÔNG TIN DỰ ÁN
Tên dự án: Soul Station

Loại dự án: Dự án học tập

GitHub: https://github.com/Uyen1210/soul_station

Ngôn ngữ: PHP, JavaScript

Framework: Laravel

Database: MySQL
