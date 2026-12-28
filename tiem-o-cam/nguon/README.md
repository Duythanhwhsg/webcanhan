# Tiệm Ổ Cắm: cách thêm sản phẩm

Trang: https://duythanhwhsg.github.io/webcanhan/tiem-o-cam/

1. Lấy món từ đầu `hang-cho.json` (đã có mã sản phẩm TikTok Shop thật). Thêm xong thì xóa món đó khỏi hàng chờ.
2. Lưu ảnh rõ nét, đúng mẫu, vào `../<ma>.jpg`: vuông, 800x800, nền trắng.
3. Thêm món vào `san-pham.json`, mục `sp`: `ma` (chữ thường và số), `ten`, `loai` (Sạc và pin, Cáp sạc, Âm thanh, Góc làm việc, Đồng hồ), `shop`, `mall` false, `id`, `link` "", `gia` "219.000đ", `anh`, `y` (2 đến 3 ý, dưới 45 ký tự), `luu` (điều người mua cần biết), `them` "YYYY-MM-DD". Đổi `ngay` thành ngày hôm nay chỉ khi đã xem lại giá.
4. Chạy `node nguon/build.js` rồi commit.

Nút mua: `link` là link hoa hồng của đúng món; để trống thì mở https://shop.tiktok.com/vn/pdp/<id> (đừng dùng tiktok.com/view/product, máy tính báo lỗi 502). `shopee` là link đúng món trên Shopee; để trống thì nút mở trang tìm kiếm Shopee. Không dán link trang kênh.
Món có `net: true` là ảnh đã làm nét từ ảnh nhỏ.
