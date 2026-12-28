// Chạy: node nguon/build.js  → kiểm tra san-pham.json rồi ghi lại ../index.html
const fs=require('fs'),path=require('path'),g=path.join(__dirname,'..'),{trang}=require('../app.js');
// Trang mới đã mở thì địa chỉ này tự chuyển sang
const CHUYEN="<script>fetch('/tiem-o-cam/manifest.webmanifest',{cache:'no-store'}).then(r=>{if(r.ok)location.replace(location.href.replace('/webcanhan/tiem-o-cam/','/tiem-o-cam/'))}).catch(()=>{})</script>";
const D=JSON.parse(fs.readFileSync(path.join(__dirname,'san-pham.json'),'utf8')),loi=[],ma=new Set(),id=new Set();
for(const p of D.sp){const t=p.ma||p.ten;
 if(!/^[a-z0-9]+$/.test(p.ma||''))loi.push(t+': ma chỉ gồm chữ thường và số');if(ma.has(p.ma))loi.push(t+': trùng ma');ma.add(p.ma);
 for(const k of['ten','loai','shop'])if(!p[k])loi.push(t+': thiếu '+k);
 if(p.id){if(!/^\d{17,20}$/.test(p.id))loi.push(t+': id sai');if(id.has(p.id))loi.push(t+': trùng id');id.add(p.id)}else if(!p.link&&!/^https:\/\/shopee\.vn\/product\/\d+\/\d+$/.test(p.shopee||''))loi.push(t+': thiếu id, link hoặc link Shopee đúng món');
 if(p.link&&!/^https:\/\//.test(p.link))loi.push(t+': link phải là https');
 if(!p.anh||!fs.existsSync(path.join(g,p.anh)))loi.push(t+': thiếu ảnh '+p.anh);if(p.video&&!fs.existsSync(path.join(g,p.video)))loi.push(t+': thiếu video');
 if(!/^\d{4}-\d\d-\d\d$/.test(p.them||''))loi.push(t+': them phải là YYYY-MM-DD');}
if(loi.length){console.error(loi.join('\n'));process.exit(1)}
// Mã phiên bản: đổi khi món hoặc giao diện đổi, app nhìn mã này để hiện nút Cập nhật
D.v=require('crypto').createHash('sha1').update(['app.js','app.css'].map(f=>fs.readFileSync(path.join(g,f),'utf8')).join('')+JSON.stringify(D)).digest('hex').slice(0,10);
fs.writeFileSync(path.join(g,'index.html'),trang(D).replace('<meta charset="utf-8">',m=>m+CHUYEN));console.log('OK',D.sp.filter(p=>!p.an).length,'món');
