# Phần mềm Duy Thanh
Đóng gói trang cá nhân thành phần mềm. Trang tải: https://duythanhwhsg.github.io/webcanhan/tai-app/

- `src-tauri/`: Windows, macOS, Linux (Tauri 2). Sửa `version` trong `tauri.conf.json` rồi đẩy lên, GitHub Actions tự đóng gói và phát hành.
- `android/dong-goi.sh`: tạo APK. Tăng `versionCode` mỗi bản và phải ký bằng đúng file khóa cũ thì máy mới cho cập nhật.
