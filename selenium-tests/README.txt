README - SELENIUM AUTOMATION TESTING
PROJECT: SOUL STATION

1. GIỚI THIỆU
------------------------------

Đây là bộ kiểm thử tự động được xây dựng bằng Selenium WebDriver và JavaScript (Node.js) nhằm kiểm thử chức năng tìm kiếm sách trên website Soul Station.

Các trường hợp kiểm thử tập trung vào:
- Tìm kiếm sách theo tên sách.
- Tìm kiếm sách theo tên tác giả.
- Tìm kiếm sách theo thể loại.
- Tìm kiếm bằng từ khóa không đầy đủ.
- Kiểm tra khi không tìm thấy kết quả.
- Kiểm tra khi để trống từ khóa tìm kiếm.
- Kiểm tra từ khóa chứa ký tự đặc biệt.

2. CÔNG NGHỆ SỬ DỤNG
------------------------------

- Ngôn ngữ: JavaScript
- Môi trường chạy: Node.js
- Công cụ kiểm thử: Selenium WebDriver
- Trình duyệt: Google Chrome
- Thư viện xử lý Excel: XLSX
- Website được kiểm thử: Soul Station (Laravel)

3. CẤU TRÚC FILE
------------------------------

Các file chính trong bộ kiểm thử:

- test-script.js:
  Chứa mã nguồn Selenium thực hiện các trường hợp kiểm thử tự động.

- data.xlsx:
  Chứa dữ liệu đầu vào và kết quả mong đợi của từng trường hợp kiểm thử.

- README.txt:
  Tài liệu hướng dẫn cài đặt và sử dụng bộ kiểm thử.

- test-results.txt:
  File ghi lại kết quả kiểm thử sau khi chương trình thực thi (được tạo sau khi chạy test).

4. YÊU CẦU MÔI TRƯỜNG
------------------------------

Trước khi chạy chương trình, cần chuẩn bị:

- Node.js đã được cài đặt.
- Google Chrome đã được cài đặt.
- Visual Studio Code hoặc một trình soạn thảo mã nguồn tương đương.
- Dự án Soul Station đã được tải về máy và cài đặt các thành phần cần thiết.


5. CÀI ĐẶT THƯ VIỆN
------------------------------

Mở Terminal tại thư mục chứa file test-script.js và chạy các lệnh:

npm init -y

npm install selenium-webdriver xlsx


6. CÁCH THỰC HIỆN KIỂM THỬ
------------------------------

Bước 1: Khởi động website Soul Station.

Mở Terminal tại thư mục dự án Laravel và chạy:

php artisan serve

Website mặc định được truy cập tại:

http://127.0.0.1:8000/

Bước 2: Kiểm tra cấu hình địa chỉ website trong file test-script.js.

Đảm bảo BASE_URL được thiết lập đúng với địa chỉ website đang chạy.

Bước 3: Kiểm tra dữ liệu trong file data.xlsx.

Đảm bảo file Excel có dữ liệu kiểm thử và các cột tương ứng với chương trình:

- TestCaseID
- Description
- Keyword
- ExpectedCount
- ExpectedTitlesJSON

Bước 4: Chạy chương trình kiểm thử.

Mở Terminal tại thư mục chứa file test-script.js và thực hiện:

node test-script.js

Bước 5: Theo dõi kết quả.

Chương trình sẽ tự động mở trình duyệt Chrome, thực hiện các trường hợp kiểm thử và ghi nhận kết quả.

Kết quả được lưu trong file:

test-results.txt


7. ĐÁNH GIÁ KẾT QUẢ
------------------------------

- PASS: Trường hợp kiểm thử đạt yêu cầu khi kết quả thực tế phù hợp với kết quả mong đợi.
- FAIL: Trường hợp kiểm thử không đạt yêu cầu khi kết quả thực tế khác với kết quả mong đợi.

Có thể dựa vào file test-results.txt để xem trạng thái của từng trường hợp kiểm thử.

8. LƯU Ý
------------------------------

- Website Soul Station phải đang hoạt động trước khi chạy Selenium.
- Không đóng trình duyệt trong khi chương trình đang thực hiện kiểm thử.
- Đảm bảo file data.xlsx nằm đúng vị trí mà test-script.js đang đọc.
- Nếu thay đổi địa chỉ website, cần cập nhật lại BASE_URL trong test-script.js.
- Nếu phát sinh lỗi khi chạy, kiểm tra lại Node.js, Google Chrome và các thư viện đã cài đặt.
