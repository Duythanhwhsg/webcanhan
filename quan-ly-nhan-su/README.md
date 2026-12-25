# Quản lý nhân sự - Công ty Thuốc lá Thanh Hóa

Bản thử nghiệm: quản lý nhân sự, lô hàng và phát hiện hàng giả bằng mã QR.

**Đây là bản mẫu của sinh viên, không phải hệ thống chính thức của Công ty TNHH MTV Thuốc lá Thanh Hóa.** Nhân viên, sản phẩm và số liệu đều là giả lập.

## Chạy thử

Trang chỉ gồm HTML, CSS và JavaScript, không cần cài đặt:

```
python3 -m http.server 8000
```

Mở http://localhost:8000. Các tài khoản dùng thử hiện ngay ở trang đăng nhập.

## Giới hạn

- Dữ liệu lưu trong trình duyệt của từng người (localStorage), không chia sẻ giữa các máy.
- Đăng nhập, phân quyền và chữ ký mã QR chạy phía trình duyệt, chỉ để minh họa. Bản dùng thật phải xử lý trên máy chủ.
- Không nhập thông tin cá nhân thật.

## Đưa lên GitHub Pages

Settings > Pages > Deploy from a branch > main, thư mục / (root) > Save.

## Thư viện

- qrcodejs 1.0.0 (MIT): tạo mã QR
- jsQR 1.4.0 (Apache 2.0): đọc mã QR từ ảnh

Tác giả: Nguyễn Duy Thanh, CNTT K26B, Trường Đại học Hồng Đức.
- three.js (MIT): cảnh 3D ở trang đăng nhập

## Tài khoản và thiết bị

- Mỗi CCCD chỉ tạo được một tài khoản. App chỉ lưu mã băm và 3 số cuối. Đây là bản thử nghiệm, đừng nhập CCCD thật.
- Dùng trên máy khác: Hồ sơ của tôi, bấm "Dùng trên thiết bị khác", quét mã rồi nhập mật khẩu.
- Muốn các máy tự cập nhật cho nhau thì cần máy chủ: điền địa chỉ Firebase Realtime Database vào hằng `SYNC` trong `index.html`.

## Tải app

Trang tải: https://duythanhwhsg.github.io/webcanhan/quan-ly-nhan-su/tai-app/ (Android, iPhone, Windows, macOS, Linux). App Android tự lấy bản web mới nhất khi có mạng, và chạy bản kèm trong máy khi mất mạng.
