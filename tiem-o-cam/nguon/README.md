# Shop bán đồ công nghệ của Thanh (tên cũ Tiệm Ổ Cắm): cách thêm sản phẩm

Trang: https://duythanhwhsg.github.io/tiem-o-cam/

1. Lấy món từ đầu `hang-cho.json` (đã có mã sản phẩm TikTok Shop thật). Thêm xong thì xóa món đó khỏi hàng chờ.
2. Lưu ảnh rõ nét, đúng mẫu, vào `../<ma>.jpg`: vuông, 800x800, nền trắng.
3. Thêm món vào `san-pham.json`, mục `sp`: `ma` (chữ thường và số), `ten`, `loai` (Sạc và pin, Cáp sạc, Âm thanh, Bàn phím và chuột, Góc làm việc, Gia dụng, Phần mềm, Đồng hồ, Thể thao), `shop`, `mall` false, `id`, `link` "", `gia` "219.000đ", `anh`, `y` (2 đến 3 ý, dưới 45 ký tự), `luu` (điều người mua cần biết), `them` "YYYY-MM-DD". Đổi `ngay` thành ngày hôm nay chỉ khi đã xem lại giá.
4. Chạy `node nguon/build.js` rồi commit.

Nút mua: `link` là link hoa hồng của đúng món; để trống thì mở https://shop.tiktok.com/vn/pdp/<id> (đừng dùng tiktok.com/view/product, máy tính báo lỗi 502). `shopee` là link đúng món trên Shopee; để trống thì nút mở trang tìm kiếm Shopee. Không dán link trang kênh.
Món có `net: true` là ảnh đã làm nét từ ảnh nhỏ.
Món chỉ bán trên Shopee: để `id` "" và bắt buộc có `shopee` đúng món (https://shopee.vn/product/<shop>/<món>).
`nguongia`: nơi đã xem giá nếu không phải TikTok Shop. `noi`: true để lên kệ "Nổi tiếng, bán chạy". `ban`: số đã bán (số nguyên), chỉ ghi khi đã thấy; `nguonban`: nơi thấy số đó nếu không phải TikTok Shop.
`ghim`: 1 để món đứng đầu các kệ (món Thanh tự gửi). Không tự bỏ hay tự thêm.
Phần mềm: chỉ nhận gian hàng chính hãng hoặc được hãng ủy quyền, có nhãn Mall. Không đưa tài khoản dùng chung, key "vĩnh viễn" giá rẻ.
`chiase`: link chia sẻ Thanh gửi, chỉ dùng trên điện thoại vì máy tính bị TikTok chặn; máy tính dùng link theo `id`. Không xóa.
`bo`: "ronaldo" để món lên kệ "Góc Ronaldo". Chỉ nhận hàng chính hãng: đồ CR7 thật, dòng Nike Mercurial, đồ Dreame (Ronaldo là đại sứ toàn cầu từ 5/2026) hoặc hãng khác đang có hợp tác chính thức đã kiểm tra nguồn; bỏ giày, áo nhái, đồ in lậu. Không ghi là hàng CR7 nếu không phải.
Nút Cập nhật trong app: `build.js` ghi mã phiên bản vào index.html, app đang mở thấy mã đổi thì hiện nút Cập nhật và số món mới. Chỉ cần chạy build rồi đẩy lên, không phải làm gì thêm.
