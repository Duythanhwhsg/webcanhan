// Shop bán đồ công nghệ của Thanh. Dữ liệu sản phẩm nằm trong <script id="data"> của index.html.
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt()+';');
const boDau=s=>String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/đ/g,'d');

// Câu hỏi kiểm tra: tot = câu trả lời an tâm
const HOI=[
 {id:'mall',hoi:'Trên tên sản phẩm có nhãn Mall không?',tot:'co'},
 {id:'ten',hoi:'Tên shop có đúng như bạn định tìm không?',tot:'co'},
 {id:'bh',hoi:'Shop có ghi rõ ai bảo hành và bao lâu không?',tot:'co'},
 {id:'re',hoi:'Giá có rẻ bất thường so với nơi khác không?',tot:'khong'},
 {id:'ngoai',hoi:'Shop có rủ chuyển tiền hoặc nhắn tin ngoài sàn không?',tot:'khong'}];
const LY={mall:'Chưa thấy nhãn Mall. Shop thường vẫn có thể bán hàng thật, nhưng sàn không cam kết chính hãng.',ten:'Tên shop chưa khớp. Shop nhái hay đặt tên gần giống hãng.',bh:'Chưa rõ ai bảo hành và bao lâu.',re:'Giá thấp bất thường là dấu hiệu hay gặp của hàng nhái.',ngoai:'Trả tiền ngoài sàn thì bạn mất quyền khiếu nại, hoàn tiền.'};
function danhGia(a){
 const tra=HOI.filter(h=>a[h.id]);
 if(a.ngoai==='co')return{muc:'tranh',ly:[LY.ngoai]};
 if(tra.length<HOI.length)return{muc:'',con:HOI.length-tra.length,ly:[]};
 const xau=HOI.filter(h=>a[h.id]!==h.tot),ro=i=>a[i]===(HOI.find(h=>h.id===i).tot==='co'?'khong':'co');
 const ly=xau.map(h=>LY[h.id]);
 if((ro('ten')||ro('re'))&&a.mall!=='co')return{muc:'tranh',ly};
 return{muc:xau.length?'hoi':'on',ly};
}
// Nút mua LUÔN mở đúng sản phẩm: link riêng (có hoa hồng) nếu đã dán, không thì trang sản phẩm theo ID. Không bao giờ mở trang kênh.
const laLink=x=>/^https:\/\/\S+$/.test(x||'');
const laKenh=x=>/^https:\/\/([a-z]+\.)?tiktok\.com\/@[^/?#]+\/?([?#].*)?$/i.test(x||'');
const laDT=()=>typeof navigator!=='undefined'&&/Android|iPhone|iPad/i.test(navigator.userAgent||'');
const linkMua=p=>laLink(p.link)&&!laKenh(p.link)?p.link:laDT()&&laLink(p.chiase)&&!laKenh(p.chiase)?p.chiase:/^\d+$/.test(p.id||'')?'https://shop.tiktok.com/vn/pdp/'+p.id:'';
// Shopee: link đúng món nếu đã dán, không thì mở trang tìm kiếm theo tên món
const linkShopee=p=>laLink(p.shopee)?p.shopee:'https://shopee.vn/search?keyword='+encodeURIComponent(p.ten);

const TAI='https://duythanhwhsg.github.io/webcanhan/tiem-o-cam/tai-app/';
// Khung trang: dùng cho cả lần đăng đầu và khi bấm Lưu ở mục Quản lý
function trang(data){return `<!DOCTYPE html>
<html lang="vi"><head><meta charset="utf-8">
<title>Shop bán đồ công nghệ của Thanh</title>
<meta name="claude:search" content="Tiệm phụ kiện công nghệ kiêm app kiểm tra gian hàng trước khi mua phụ kiện công nghệ: trả lời 5 câu hỏi để biết nên mua, hỏi thêm hay tránh. Có cửa hàng xếp giá thấp trước, lọc theo giá, trang chi tiết từng món, món đã lưu, hướng dẫn kiểm tra theo hãng và mục quản lý link cho chủ trang. Màu đỏ vàng, linh vật là chiếc ổ điện cười, dạng catalog tiếp thị liên kết.">
<meta name="description" content="Kiểm tra gian hàng trước khi mua phụ kiện công nghệ và mở đúng trang bán.">
<meta name="viewport" content="width=device-width,initial-scale=1">
<link href="https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@400;600;800&display=swap" rel="stylesheet">
<meta name="theme-color" content="#d3202a"><link rel="manifest" href="manifest.webmanifest"><link rel="apple-touch-icon" href="icon-192.png"><meta property="og:title" content="Shop bán đồ công nghệ của Thanh"><meta property="og:description" content="Phụ kiện công nghệ từ gian hàng TikTok Shop, mỗi ngày có món mới."><meta property="og:image" content="https://duythanhwhsg.github.io/webcanhan/tiem-o-cam/chia-se.jpg"><link rel="icon" href="icon-192.png"><link rel="stylesheet" href="app.css"></head><body>
<header class="b top"><a class="hieu" href="#san-pham"><img src="logo.svg" alt="" width="40" height="40"><b>Shop bán đồ công nghệ<small>của Thanh</small></b></a><nav id="tabs" aria-label="Mục chính"></nav><a class="tai" href="${TAI}">Tải app</a></header>
<main id="app"></main>
<footer class="b"><p class="hieu"><img src="logo.svg" alt="" width="44" height="44"><b>Shop bán đồ công nghệ của Thanh</b></p><p><b>Trang này có tiếp thị liên kết.</b> Khi bạn mua qua nút trên trang, người giới thiệu có thể nhận hoa hồng từ sàn.</p><p>Đơn hàng, giao hàng và đổi trả do shop trên TikTok Shop hoặc Shopee xử lý. Kết quả kiểm tra là gợi ý, không phải xác nhận hàng thật hay giả.</p></footer>
<script type="application/json" id="data">${JSON.stringify(data).replace(/</g,'\\u003c')}</script>
<script src="app.js"></script></body></html>
`}
const giaSo=p=>+String(p.gia||'').replace(/\D/g,'')||0;
const KHOANG={'':[0,Infinity],'0-100':[1,1e5],'100-300':[1e5,3e5],'300-1000':[3e5,1e6],'1000':[1e6,Infinity]};
function loc(L,{q='',cat='Tất cả',mall=false,gia='',xep='re'}={}){
 const w=boDau(q).split(/\s+/).filter(Boolean),[a,b]=KHOANG[gia]||KHOANG[''];
 const R=L.filter(p=>!p.an&&(cat==='Tất cả'||p.loai===cat)&&(!mall||p.mall)&&(!gia||(giaSo(p)>=a&&giaSo(p)<b))&&w.every(x=>boDau([p.ten,p.loai,p.shop].join(' ')).includes(x)));
 const v=p=>giaSo(p)||(xep==='dat'?-1:Infinity);
 if(xep==='moi')return R.sort((x,y)=>(y.them||'').localeCompare(x.them||'')||v(x)-v(y));
 return xep==='mall'?R.sort((x,y)=>(!!y.mall-!!x.mall)||v(x)-v(y)):R.sort((x,y)=>xep==='dat'?v(y)-v(x):v(x)-v(y));
}
const moiNhat=L=>{const n=L.reduce((m,p)=>!p.an&&(p.them||'')>m?p.them:m,'');return{ngay:n,L:loc(L.filter(p=>p.them===n&&n),{}).sort((x,y)=>(y.ghim||0)-(x.ghim||0))}};
const noiTieng=L=>L.filter(p=>!p.an&&p.noi).sort((x,y)=>(y.ghim||0)-(x.ghim||0)||(y.ban||0)-(x.ban||0)||giaSo(x)-giaSo(y));
const daBan=n=>n>=1000?String(Math.round(n/100)/10).replace('.',',')+'K':String(n);
// Sổ hoa hồng: chỉ nằm trên máy của chủ shop, không gửi đi đâu
const soTien=x=>{const s=String(x??'').trim();return/^[\d.,\s]+(đ|₫|vnd)?$/i.test(s)?+s.replace(/\D/g,''):0};
const tienVN=n=>String(Math.round(n)).replace(/\B(?=(\d{3})+$)/g,'.')+'đ';
const tongHH=(L,thang='')=>L.filter(x=>!thang||x.ngay.startsWith(thang)).reduce((o,x)=>{o[x.tt]+=x.tien;o.tat+=x.tien;return o},{cho:0,rut:0,ve:0,tat:0});
const ngayVN=n=>n.split('-').reverse().slice(0,2).map(Number).join('/');
if(typeof module!=='undefined')module.exports={soTien,tienVN,tongHH,noiTieng,daBan,moiNhat,ngayVN,giaSo,loc,laKenh,danhGia,trang,linkMua,linkShopee,HOI,boDau};

if(typeof document!=='undefined'){
const $=i=>document.getElementById(i),D=JSON.parse($('data').textContent);
const doc=(k,m)=>{try{return JSON.parse(localStorage.getItem(k))??m}catch{return m}},ghi=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch{}};
const TRONG=window.TRONG_APP===true||/TiemOCamApp/.test(navigator.userAgent)||matchMedia('(display-mode: standalone)').matches||navigator.standalone===true;
if(TRONG)document.documentElement.classList.add('trongapp');
const NOI={'TikTok Shop':'https://www.tiktok.com/','Shopee':'https://affiliate.shopee.vn/'};
const docHH=()=>doc('mds-hh',[]).map(x=>x.tt==='ve'?x:{...x,tt:'rut'});
let luu=doc('mds-luu',[]),xemQua=doc('mds-xem',[]),chu=false;
const MOI=moiNhat(D.sp);
const S={q:'',cat:'Tất cả',mall:false,gia:'',xep:'re',mon:'',tra:{},nhap:null};
const IC={'san-pham':'<path d="M6 8h12l1 12H5zM9 8a3 3 0 0 1 6 0"/>','kiem-tra':'<path d="M12 3l8 3v6c0 5-4 8-8 9-4-1-8-4-8-9V6zM8.5 12l2.5 2.5 4.5-5"/>','huong-dan':'<path d="M5 4h11l3 3v13H5zM9 10h6M9 14h6"/>','hoa-hong':'<path d="M4 7h15v12H4zM4 7l11-3v3M15 13h4"/>','da-luu':'<path d="M12 20S4 15 4 9a4 4 0 0 1 8-1 4 4 0 0 1 8 1c0 6-8 11-8 11z"/>','quan-ly':'<path d="M4 7h10M18 7h2M4 17h2M10 17h10"/><circle cx="16" cy="7" r="2"/><circle cx="8" cy="17" r="2"/>'};
const svg=k=>`<svg viewBox="0 0 24 24" aria-hidden="true">${IC[k]}</svg>`;
const TEN={'san-pham':'Sản phẩm','kiem-tra':'Kiểm tra','huong-dan':'Hướng dẫn','da-luu':'Đã lưu','hoa-hong':'Hoa hồng','quan-ly':'Quản lý'};
const mon=()=>{const h=location.hash.slice(1);return h.startsWith('sp-')?D.sp.find(p=>p.ma===h.slice(3)&&!p.an):null};
const muc=()=>{const h=location.hash.slice(1);if(mon())return'mon';return TEN[h]&&(h!=='quan-ly'||chu)&&(h!=='hoa-hong'||TRONG)?h:'san-pham'};
const chep=async(b,t)=>{const c=b.textContent;try{await navigator.clipboard.writeText(t);b.textContent='Đã chép'}catch{b.textContent='Không chép được'}setTimeout(()=>b.textContent=c,1600)};

const anh=p=>p.anh?`<img loading="lazy" src="${esc(p.anh)}" alt="${esc(p.ten)}"${p.kin?' class="full"':''}>`:'<span>Chưa có ảnh</span>';
const tim=p=>{const co=luu.includes(p.ma);return`<button type="button" class="heart" data-luu="${esc(p.ma)}" aria-pressed="${co}" aria-label="${co?'Bỏ lưu':'Lưu'} ${esc(p.ten)}">${svg('da-luu')}</button>`};
const the=p=>`<article><a class="the" href="#sp-${esc(p.ma)}"><div class="pic">${anh(p)}${p.mall?'<b class="mall">Mall</b>':''}${p.them&&p.them===MOI.ngay?'<b class="moi">Mới</b>':''}</div><h3>${esc(p.ten)}</h3><p class="gia">${p.gia?esc(p.gia):'Xem giá trên sàn'}</p>${p.ban?`<p class="ban">Đã bán ${daBan(p.ban)}</p>`:''}<p class="shop">${esc(p.shop)}</p></a>${tim(p)}</article>`;
const xem=p=>{const g=document.createElement('dialog'),l=linkMua(p);g.className='xem';g.innerHTML=`<video controls autoplay playsinline src="${esc(p.video)}"></video><div class="act">${l?`<a class="btn go" href="${esc(l)}" target="_blank" rel="sponsored noopener">Mở TikTok Shop</a>`:''}<button type="button" class="btn">Đóng</button></div>`;g.onclose=()=>g.remove();g.onclick=e=>{if(e.target===g||e.target.closest('button')){g.close();g.remove()}};document.body.append(g);g.showModal()};
const MT={trai:'M15 5l-7 7 7 7',phai:'M9 5l7 7-7 7'};
const nutMui=(h,t,x)=>`<button type="button" class="mui ${h}" ${x} aria-label="${t}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${MT[h]}"/></svg></button>`;
const dauKe=(ten,n)=>`<div class="kd"><h2>${ten}<small>${n} món</small></h2><div class="cap">${nutMui('trai','Sang trái','data-cuon="-1"')}${nutMui('phai','Sang phải','data-cuon="1"')}</div></div>`;
const xetMui=r=>{const[a,b]=r.parentNode.querySelectorAll('[data-cuon]');if(!b)return;a.parentNode.hidden=r.scrollWidth<=r.clientWidth+4;a.disabled=r.scrollLeft<4;b.disabled=r.scrollLeft+r.clientWidth>r.scrollWidth-4};
const luoi=()=>{const L=loc(D.sp,S);$('n').textContent=L.length?L.length+' sản phẩm':'Chưa có món phù hợp. Bạn thử đổi khoảng giá hoặc chọn “Tất cả”.';$('g').innerHTML=L.map(the).join('')};
const ketQua=()=>{const r=danhGia(S.tra),p=D.sp.find(x=>x.ma===S.mon),k=$('kq');k.className=r.muc;
 if(!r.muc){k.innerHTML=`<h3>Còn ${r.con} câu</h3><p>Mở trang sản phẩm bên sàn, nhìn rồi trả lời. Kết quả hiện ở đây.</p>`;return}
 const l=p&&linkMua(p);
 k.innerHTML=`<h3>${{on:'Ổn để đặt',hoi:'Nên hỏi thêm',tranh:'Nên tránh'}[r.muc]}</h3><p>${{on:'Cả 5 điều đều tốt. Khi nhận hàng, bạn nhớ quay lúc mở hộp.',hoi:'Chưa có dấu hiệu nặng, nhưng còn điểm cần làm rõ trước khi trả tiền.',tranh:'Có dấu hiệu rủi ro cao. Bạn nên tìm shop khác.'}[r.muc]}</p>${r.ly.length?`<ul>${r.ly.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`:'<br>'}${r.muc==='hoi'?'<button type="button" class="btn" data-tin>Chép câu hỏi gửi shop</button>':''}${r.muc!=='tranh'&&l?`<a class="btn" href="${esc(l)}" target="_blank" rel="sponsored noopener">Mở TikTok Shop</a>`:''}<button type="button" class="btn" data-lai>Kiểm tra món khác</button>`};
const cauHoi=()=>{$('hoi').innerHTML=HOI.map(h=>`<div class="q"><p>${esc(h.hoi)}</p><div>${[['co','Có'],['khong','Không'],['ro','Chưa rõ']].map(([v,t])=>`<button type="button" data-h="${h.id}" data-v="${v}" aria-pressed="${S.tra[h.id]===v}">${t}</button>`).join('')}</div></div>`).join('')};
const goiY=()=>{const p=D.sp.find(x=>x.ma===S.mon);$('gy').textContent=p?`Shop cần tìm: ${p.shop}.${p.mall?` Ngày ${D.ngay} sản phẩm này có nhãn Mall.`:' Mình chưa xác nhận nhãn Mall của shop này, bạn nhìn kỹ nhé.'}`:'Dùng được cho mọi món trên TikTok Shop, Shopee hay Lazada.'};

const PM=[['Canva','Làm ảnh bìa, poster, slide. Có bản miễn phí.','https://www.canva.com/vi_vn/'],['CapCut','Cắt ghép video ngắn, thêm phụ đề. Có bản miễn phí.','https://www.capcut.com/'],['Microsoft 365','Word, Excel, PowerPoint, gói 12 tháng. Mua ở gian hàng Microsoft Việt Nam trên TikTok Shop.','ms365'],['Bitwarden','Giữ mật khẩu an toàn. Có bản miễn phí.','https://bitwarden.com/'],['VLC','Mở được hầu hết loại video. Miễn phí.','https://www.videolan.org/vlc/']];
const VE={
'san-pham':()=>{const cats=['Tất cả',...new Set(D.sp.filter(p=>!p.an).map(p=>p.loai))],R=loc(D.sp,{}).filter(p=>giaSo(p)&&giaSo(p)<=15e4),lc=(o,v)=>o.map(([k,t])=>`<option value="${k}"${k===v?' selected':''}>${t}</option>`).join('');$('app').innerHTML=`<section class="hero"><img class="biah" src="bia-hieu.svg" alt="Linh vật Shop bán đồ công nghệ của Thanh đeo tai nghe, đang sạc điện thoại và loa"><div class="b hb"><h1>Đồ công nghệ, gia dụng từ ${esc(R[0]?.gia||'')}</h1><p>Chọn món, bấm mua là mở đúng trang sản phẩm trên TikTok Shop hoặc Shopee.</p><input type="search" id="q" placeholder="Tìm nồi chiên, chuột, sạc…" aria-label="Tìm sản phẩm" value="${esc(S.q)}"><button type="button" class="btn het" id="het">Xem tất cả ${loc(D.sp,{}).length} món</button></div></section>
<section class="b ke">${dauKe('Mới lên ngày '+ngayVN(MOI.ngay),MOI.L.length)}<div class="ray" tabindex="0" aria-label="Món mới lên">${MOI.L.map(the).join('')}</div></section>
${(L=>L.length?`<section class="b re cr">${dauKe('Góc Ronaldo',L.length)}<p class="mut">Đồ của Dreame và Nike, hai hãng có Ronaldo làm đại sứ. Không phải hàng in tên CR7.</p><div class="ray" tabindex="0" aria-label="Góc Ronaldo">${L.map(the).join('')}</div></section>`:'')(D.sp.filter(p=>!p.an&&p.bo==='ronaldo').sort((x,y)=>(y.ghim||0)-(x.ghim||0)||giaSo(x)-giaSo(y)))}
<section class="b re noi">${dauKe('Nổi tiếng, bán chạy',noiTieng(D.sp).length)}<div class="ray" tabindex="0" aria-label="Món nổi tiếng, bán chạy">${noiTieng(D.sp).map(the).join('')}</div></section>
<section class="b nhom"><h2>Mua theo nhóm</h2><div class="ng">${cats.slice(1).map(c=>{const p=D.sp.find(x=>!x.an&&x.loai===c&&!x.kin&&!x.net)||D.sp.find(x=>!x.an&&x.loai===c);return`<button type="button" data-nhom="${esc(c)}"><span>${anh(p)}</span><b>${esc(c)}</b></button>`}).join('')}</div></section>
<section class="b re">${dauKe('Dưới 150.000đ',R.length)}<div class="ray" tabindex="0" aria-label="Món dưới 150.000đ">${R.map(the).join('')}</div></section>
<section class="b pm"><h2>Phần mềm nên có</h2><p class="mut">Microsoft 365 mở trang bán trên TikTok Shop, có thể có hoa hồng. Các mục còn lại mở trang chính thức của hãng, không có hoa hồng.</p><ul>${PM.map(([t,m,k])=>{const g=D.sp.find(x=>x.ma===k);return[t,m,g?linkMua(g):k]}).map(([t,m,l])=>`<li><a href="${l}" target="_blank" rel="${l.includes('tiktok')?'sponsored ':''}noopener"><b>${t}</b><span>${m}</span></a></li>`).join('')}</ul></section>
<section class="b" id="tatca"><h2>Tất cả sản phẩm</h2><div class="fil">${cats.map(c=>`<button type="button" data-cat="${esc(c)}" aria-pressed="${c===S.cat}">${esc(c)}</button>`).join('')}</div>
<div class="loc"><label>Khoảng giá<select id="kg">${lc([['','Mọi giá'],['0-100','Dưới 100.000đ'],['100-300','100.000 đến 300.000đ'],['300-1000','300.000 đến 1 triệu'],['1000','Từ 1 triệu']],S.gia)}</select></label><label>Sắp xếp<select id="xep">${lc([['re','Giá thấp trước'],['moi','Mới lên trước'],['dat','Giá cao trước'],['mall','Có nhãn Mall trước']],S.xep)}</select></label></div>
<label class="ck"><input type="checkbox" id="o"${S.mall?' checked':''}> Chỉ món đã thấy nhãn Mall</label><p class="mut" id="n" aria-live="polite"></p><div class="grid" id="g"></div><p class="mut" style="margin-top:20px;font-size:14px">Giá và số đã bán xem ngày ${esc(D.ngay)}, nguồn ghi trong từng món, có thể đổi theo phân loại và khuyến mãi.</p></section>`;
 $('het').onclick=()=>$('tatca').scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'});$('q').oninput=e=>{S.q=e.target.value;luoi()};$('q').onkeydown=e=>{if(e.key==='Enter'){e.target.blur();$('tatca').scrollIntoView()}};$('o').onchange=e=>{S.mall=e.target.checked;luoi()};$('kg').onchange=e=>{S.gia=e.target.value;luoi()};$('xep').onchange=e=>{S.xep=e.target.value;luoi()};luoi();document.querySelectorAll('.ray').forEach(r=>{xetMui(r);r.onscroll=()=>xetMui(r)})},
'mon':()=>{const p=mon(),l=linkMua(p),sp=linkShopee(p),K=loc(D.sp,{cat:p.loai}).filter(x=>x!==p).slice(0,4);xemQua=[p.ma,...xemQua.filter(x=>x!==p.ma)].slice(0,8);ghi('mds-xem',xemQua);const C=loc(D.sp,{cat:p.loai}),vt=C.indexOf(p),ke=d=>C[(vt+d+C.length)%C.length];
$('app').innerHTML=`<section class="b ct"><div class="ca"><div class="kh"><div class="pic">${anh(p)}${p.mall?'<b class="mall">Mall</b>':''}</div>${tim(p)}${C.length>1?nutMui('trai','Món trước: '+esc(ke(-1).ten),`data-sang="${esc(ke(-1).ma)}"`)+nutMui('phai','Món sau: '+esc(ke(1).ten),`data-sang="${esc(ke(1).ma)}"`):''}</div>${p.video?`<button type="button" class="btn vd" data-xem="${esc(p.ma)}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>Xem video 12 giây</button>`:''}</div>
<div><a class="lui" href="#san-pham">Về cửa hàng</a><h2>${esc(p.ten)}</h2>${p.gia?`<p class="gia to">${esc(p.gia)}</p>`:`<p class="gia to"><a href="${esc(l||sp)}" target="_blank" rel="sponsored noopener">Bấm để xem giá</a></p><p class="mut nho">App chưa có giá đúng của món này. Bấm dòng trên để xem giá hôm nay trên ${l?'TikTok Shop':'Shopee'}.</p>`}${p.gia?`<p class="mut nho">Giá tham khảo ${esc(p.xem||D.ngay)}, xem tại ${esc(p.nguongia||'TikTok Shop')}. Giá trên sàn có thể khác.${p.nguonban?` Số đã bán là của ${esc(p.nguonban)}.`:''}</p>`:''}
<div class="sh"><div><span>Gian hàng</span><b>${esc(p.shop)}</b></div><p>${p.mall?`Đã thấy nhãn Mall ngày ${esc(D.ngay)}.`:'Chưa xác nhận nhãn Mall. Bạn nên kiểm tra trước khi đặt.'}</p><button type="button" class="btn" data-kt="${esc(p.ma)}">Kiểm tra shop này</button></div>
<ul>${(p.y||[]).map(x=>`<li>${esc(x)}</li>`).join('')}</ul>${p.net?'<p class="mut nho">Ảnh đã làm nét từ ảnh nhỏ, chi tiết và chữ có thể khác nhẹ. Bạn xem ảnh gốc trên trang bán.</p>':''}${p.luu?`<p class="can"><b>Cần biết:</b> ${esc(p.luu)}</p>`:''}
<div class="mua">${l?`<a class="btn go" href="${esc(l)}" target="_blank" rel="sponsored noopener">Mua trên TikTok Shop</a>`:''}${l&&p.loai==='Phần mềm'&&!laLink(p.shopee)?'':`<a class="btn spe" href="${esc(sp)}" target="_blank" rel="sponsored noopener">${laLink(p.shopee)?'Mua trên Shopee':'Tìm trên Shopee'}</a>`}</div></div></section>${K.length?`<section class="b" style="padding-top:0"><h2>Cùng nhóm ${esc(p.loai.toLowerCase())}</h2><div class="grid">${K.map(the).join('')}</div></section>`:''}`},
'kiem-tra':()=>{$('app').innerHTML=`<section class="b chk"><div><h2>Shop này có đáng tin không?</h2><label for="mon" class="mut">Món bạn định mua</label><select id="mon"><option value="">Món khác, không có trong app</option>${D.sp.filter(p=>!p.an).map(p=>`<option value="${esc(p.ma)}"${p.ma===S.mon?' selected':''}>${esc(p.ten)}</option>`).join('')}</select><p class="mut" id="gy" style="margin-top:10px"></p><div id="hoi"></div></div><div id="kq" aria-live="polite"></div></section>`;
 $('mon').onchange=e=>{S.mon=e.target.value;S.tra={};goiY();cauHoi();ketQua()};goiY();cauHoi();ketQua()},
'huong-dan':()=>{$('app').innerHTML=`<section class="b"><h2>Bốn việc nên làm khi mua</h2><ol class="steps"><li><h3>Tìm nhãn Mall</h3><p>TikTok Shop và Shopee gắn chữ “Mall” cho hãng hoặc nhà bán đã qua xét duyệt. Lazada dùng chữ “LazMall”.</p></li><li><h3>Đọc đúng tên shop</h3><p>Shop nhái hay đặt tên gần giống. So từng chữ với tên shop ghi trong app.</p></li><li><h3>Hỏi bảo hành</h3><p>Ai bảo hành, bao lâu, có hóa đơn không. Lưu lại tin nhắn trả lời của shop.</p></li><li><h3>Quay lúc mở hộp</h3><p>Quay liền mạch từ khi hộp còn dán kín. Đây là bằng chứng khi cần đổi trả.</p></li></ol></section>
<section class="b" style="padding-top:0"><h2>Kiểm tra theo hãng</h2><div class="brand"><div><h3>Loa JBL</h3><p>Quét mã QR trên tem hộp, hoặc vào <a href="https://hotro.pgi.com.vn" target="_blank" rel="noopener">hotro.pgi.com.vn</a> rồi nhập số seri và mã sản phẩm. PGI là nhà phân phối JBL tại Việt Nam.</p></div><div><h3>Sạc dự phòng Vention</h3><p>Trang bán của Vention Store Việt Nam ghi bảo hành 2 năm. Khi nhận, so mức công suất in trên thân với trang bán: 165W là tổng các cổng, một cổng USB-C tối đa 100W.</p></div><div><h3>Hãng khác</h3><p>Vào trang chính thức của hãng, tìm mục “Nơi mua” hoặc “Đại lý” để biết tên gian hàng đúng.</p></div></div></section>
<section class="b vid"><video controls playsinline preload="metadata" poster="bia.jpg" src="gioi-thieu.mp4"></video><div><h2>Xem nhanh trong 30 giây</h2><p>Ba điều cần nhìn trước khi đặt. Video mới có trên TikTok <a href="https://www.tiktok.com/@thanh.techwear" target="_blank" rel="noopener">@thanh.techwear</a>.</p></div></section>`},
'da-luu':()=>{const V=xemQua.map(m=>D.sp.find(p=>p.ma===m&&!p.an)).filter(Boolean),L=D.sp.filter(p=>!p.an&&luu.includes(p.ma));$('app').innerHTML=`<section class="b"><h2>Món đã lưu</h2>${L.length?`<p class="mut">Danh sách chỉ nằm trên máy này.</p><div class="grid">${L.map(the).join('')}</div>`:'<p style="margin-bottom:16px">Bạn chưa lưu món nào. Bấm hình trái tim trên sản phẩm để giữ lại xem sau.</p><a class="btn go" href="#san-pham">Xem sản phẩm</a>'}</section>${V.length?`<section class="b" style="padding-top:0"><h2>Vừa xem</h2><div class="grid">${V.map(the).join('')}</div></section>`:''}`},
'hoa-hong':()=>{if(!doc('mds-chu',false)){ghi('mds-chu',true);if(doc('mds-chu',false))return ve()}
 const L=docHH().sort((a,b)=>b.ngay.localeCompare(a.ngay)||b.id-a.id),T=tongHH(L);
 $('app').innerHTML=`<section class="b hh"><form id="fh" class="hht"><label for="ht">Số tiền hoa hồng</label><input type="text" id="ht" inputmode="numeric" placeholder="0" autocomplete="off"><div class="rut">${Object.keys(NOI).map((k,i)=>`<button class="btn go" value="${k}">Rút trên ${i?'Shopee':'TikTok'}</button>`).join('')}</div><p id="tk" role="status">Bấm nút là app ghi sổ và mở sàn để bạn rút tiền.</p></form>
<dl><div><dt>Đang rút</dt><dd>${tienVN(T.rut)}</dd></div><div><dt>Đã về ngân hàng</dt><dd>${tienVN(T.ve)}</dd></div></dl>
<details class="tien"${L.length?'':' open'}><summary>Muốn tiền tự về, khỏi bấm gì</summary><p><b>TikTok:</b> vào Thu nhập, chọn Số dư tiền rút, chọn rút tự động rồi bấm Lưu. Làm một lần, sau đó TikTok tự chuyển hằng tuần khi đủ mức tối thiểu.</p><p><b>Shopee:</b> khai tài khoản nhận tiền trong Shopee Affiliate một lần, Shopee trả theo tháng.</p><p>Tiền nằm ở sàn, nên lệnh chuyển phải do TikTok hoặc Shopee thực hiện. App này chỉ ghi sổ trên máy bạn.</p></details>
${L.length?`<h3>Đã ghi</h3><ul class="so">${L.map(x=>`<li><div><b>${tienVN(x.tien)}</b><small>${esc(x.san)}, ${x.ngay.split('-').reverse().join('/')}</small></div><button type="button" class="btn" data-ve="${x.id}" aria-pressed="${x.tt==='ve'}">${x.tt==='ve'?'Đã về':'Đang rút'}</button><button type="button" class="lk" data-xoa="${x.id}">Xóa</button></li>`).join('')}</ul><p class="mut nho">Tiền về rồi thì bấm “Đang rút” để đổi thành “Đã về”.</p>`:''}</section>`;
 $('ht').oninput=e=>{const v=soTien(e.target.value);e.target.value=v?tienVN(v).slice(0,-1):''};
 $('fh').onsubmit=e=>{e.preventDefault();const tien=soTien($('ht').value),san=e.submitter?.value||'TikTok Shop',n=new Date();if(!tien){$('tk').textContent='Bạn nhập số tiền trước nhé.';return $('ht').focus()}
 ghi('mds-hh',[...L,{id:Date.now(),tien,san,tt:'rut',ngay:[n.getFullYear(),String(n.getMonth()+1).padStart(2,'0'),String(n.getDate()).padStart(2,'0')].join('-')}]);const ok=docHH().length>L.length;window.open(NOI[san],'_blank','noopener');ve();$('tk').textContent=ok?`Đã ghi ${tienVN(tien)}. Bấm rút trong ${san==='Shopee'?'Shopee':'TikTok'} là xong.`:'Máy chưa ghi được sổ, nhưng bạn vẫn rút được trên sàn.'}},
'quan-ly':()=>{const N=S.nhap??=structuredClone(D.sp);$('app').innerHTML=`<section class="b"><h2>Quản lý</h2><p class="mut">Chỉ bạn thấy mục này.</p>
<div class="chung"><h3>Nút mua mở đúng từng món</h3><p>Món chưa có link hoa hồng thì nút mở trang sản phẩm thường, đơn đó chưa tính hoa hồng cho bạn. Dán link hoa hồng của đúng món vào danh sách dưới là nút đổi theo.</p><p>Đã có link hoa hồng: ${N.filter(p=>!p.an&&laLink(p.link)).length} trên ${N.filter(p=>!p.an).length} món.</p></div>
<details class="tien"><summary>Hoa hồng về ngân hàng thế nào?</summary><ol><li>Khách bấm link của bạn rồi mua trong 7 ngày.</li><li>Đơn hoàn tất và quyết toán xong, TikTok mới trả hoa hồng.</li><li>Bạn liên kết ngân hàng một lần, ngay trong ứng dụng TikTok và Shopee Affiliate. Tên phải trùng tên chủ tài khoản.</li><li>Shopee đối soát rồi chuyển khoản theo tháng. TikTok cộng vào số dư, bạn bấm rút về ngân hàng.</li><li>Món nào chưa dán link hoa hồng thì đơn của món đó không có hoa hồng.</li></ol><p>App này không giữ tiền và không cần số tài khoản của bạn. Đừng gửi số thẻ hay mã OTP cho ai.</p></details>
<h3 style="margin-top:24px">Từng sản phẩm</h3><p class="mut">Link phải là link của sản phẩm, không phải link trang kênh.</p>${N.map((p,i)=>`<div class="ql">${p.anh?`<img src="${esc(p.anh)}" alt="">`:'<i></i>'}<div><div class="two"><label>Tên sản phẩm<input type="text" id="t${i}" data-i="${i}" data-k="ten" value="${esc(p.ten)}"></label><label>Tên shop<input type="text" id="s${i}" data-i="${i}" data-k="shop" value="${esc(p.shop)}"></label></div><label>Link hoa hồng của món này<input type="url" id="l${i}" data-i="${i}" data-k="link" placeholder="https://..." value="${esc(p.link)}"></label><label>Link Shopee (nếu có)<input type="url" id="e${i}" data-i="${i}" data-k="shopee" placeholder="https://..." value="${esc(p.shopee)}"></label><div class="two"><label>Giá tham khảo<input type="text" id="p${i}" data-i="${i}" data-k="gia" value="${esc(p.gia)}"></label><label>Nhóm<input type="text" id="c${i}" data-i="${i}" data-k="loai" value="${esc(p.loai)}"></label></div><label>Đổi ảnh<br><input type="file" accept="image/*" id="a${i}" data-anh="${i}"></label><label class="ck"><input type="checkbox" id="m${i}" data-i="${i}" data-k="mall"${p.mall?' checked':''}> Có nhãn Mall</label><label class="ck"><input type="checkbox" id="h${i}" data-i="${i}" data-k="an"${p.an?' checked':''}> Ẩn khỏi app</label></div></div>`).join('')}
<div class="bar"><button type="button" class="btn go" data-ghi>Lưu</button><button type="button" class="btn" data-them>Thêm sản phẩm</button><span id="tt" role="status"></span></div></section>`}};

const ve=()=>{const m=muc();$('tabs').innerHTML=Object.keys(TEN).filter(k=>(k!=='quan-ly'||chu)&&(k!=='hoa-hong'||TRONG&&doc('mds-chu',false))).map(k=>`<a href="#${k}"${k===m||(m==='mon'&&k==='san-pham')?' aria-current="page"':''}>${svg(k)}${TEN[k]}</a>`).join('');VE[m]()};
const luuTrang=async()=>{const t=$('tt'),N=S.nhap;
 for(const p of N){if(!p.ten.trim())return t.textContent='Có sản phẩm chưa có tên.';for(const k of['link','shopee']){p[k]=(p[k]||'').trim();if(laKenh(p[k]))return t.textContent=`Link của “${p.ten}” đang là link trang kênh. Bạn dán link của đúng sản phẩm nhé.`;if(p[k]&&!/^https:\/\/\S+$/.test(p[k]))return t.textContent=`Link của “${p.ten}” phải bắt đầu bằng https://`}}
 t.textContent='Đang lưu…';const moi={...D,sp:N},h=trang(moi);
 try{const a=await window.claude?.use?.('artifact');if(!a)throw{code:'khong'};
  try{await a.publish({'index.html':h})}catch(e){if(e.code!=='capability_disabled')throw e;await a.publish(h)}
  Object.assign(D,moi);S.nhap=null;ve();$('tt').textContent='Đã lưu.'}
 catch(e){$('tt').textContent=e.code==='conflict'?'Trang vừa có bản mới hơn. Tải lại rồi sửa lại giúp mình.':'Chưa lưu được. Bạn mở trang trong Claude bằng tài khoản của mình rồi thử lại.'}};

$('app').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;
 if(d.cat){S.cat=d.cat;document.querySelectorAll('[data-cat]').forEach(x=>x.setAttribute('aria-pressed',x===b));luoi()}
 else if(d.nhom){S.cat=d.nhom;document.querySelectorAll('[data-cat]').forEach(x=>x.setAttribute('aria-pressed',x.dataset.cat===d.nhom));luoi();$('tatca').scrollIntoView()}
 else if(d.luu){luu=luu.includes(d.luu)?luu.filter(x=>x!==d.luu):[...luu,d.luu];ghi('mds-luu',luu);if(muc()==='da-luu')ve();else document.querySelectorAll(`[data-luu="${CSS.escape(d.luu)}"]`).forEach(x=>x.setAttribute('aria-pressed',luu.includes(d.luu)))}
 else if(d.cuon){const r=b.closest('section').querySelector('.ray');r.scrollBy({left:d.cuon*r.clientWidth*.8,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'})}
 else if(d.sang)location.replace('#sp-'+d.sang);
 else if(d.chep)chep(b,d.chep);
 else if(d.xem)xem(D.sp.find(p=>p.ma===d.xem));
 else if(d.kt){S.mon=d.kt;S.tra={};location.hash='kiem-tra';scrollTo(0,0)}
 else if(d.h){S.tra[d.h]=d.v;b.parentNode.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===b));ketQua()}
 else if('lai'in d){S.mon='';S.tra={};ve();scrollTo(0,0)}
 else if('tin'in d)chep(b,'Chào shop, mình muốn hỏi trước khi đặt: sản phẩm là hàng chính hãng do ai phân phối, bảo hành ở đâu và bao lâu, có hóa đơn không ạ?');
 else if(d.xoa){if(b.textContent==='Xóa'){b.textContent='Xóa thật?';setTimeout(()=>b.textContent='Xóa',3000)}else{ghi('mds-hh',doc('mds-hh',[]).filter(x=>x.id!=d.xoa));ve()}}
 else if(d.ve){ghi('mds-hh',docHH().map(x=>x.id==d.ve?{...x,tt:x.tt==='ve'?'rut':'ve'}:x));ve()}
 else if('them'in d){S.nhap.push({ma:'m'+Date.now(),ten:'',shop:'',loai:'Khác',id:'',link:'',gia:'',anh:'',y:[]});ve();const x=$('t'+(S.nhap.length-1));x.focus();x.scrollIntoView({block:'center'})}
 else if('ghi'in d)luuTrang()});
$('app').addEventListener('input',e=>{const{i,k}=e.target.dataset;if(k)S.nhap[i][k]=e.target.type==='checkbox'?e.target.checked:e.target.value});
$('app').addEventListener('change',async e=>{const i=e.target.dataset.anh,f=e.target.files?.[0];if(i==null||!f)return;
 try{const m=await createImageBitmap(f),k=Math.min(1,640/Math.max(m.width,m.height)),c=document.createElement('canvas');c.width=m.width*k;c.height=m.height*k;const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,c.width,c.height);x.drawImage(m,0,0,c.width,c.height);S.nhap[i].anh=c.toDataURL('image/jpeg',.82);S.nhap[i].kin=false;const y=scrollY;ve();scrollTo(0,y)}catch{$('tt').textContent='Ảnh này không đọc được. Thử ảnh JPG hoặc PNG.'}});
let cu=location.hash,cuon=0;$('app').addEventListener('click',e=>{if(e.target.closest('.the')&&muc()==='san-pham')cuon=scrollY},true);
addEventListener('hashchange',()=>{const ve_=cu.startsWith('#sp-')&&muc()==='san-pham';cu=location.hash;ve();scrollTo(0,ve_?cuon:0)});
ve();
if(TRONG)document.querySelector('footer').append(Object.assign(document.createElement('a'),{href:'#hoa-hong',className:'chu',textContent:'Dành cho chủ shop: hoa hồng'}));
// Vừa bấm tải ở trang tải app: vào tiệm luôn, nhắc bước mở file
{const c=new URLSearchParams(location.search).get('cai'),L={and:'Đang tải. Xong thì kéo thông báo xuống, bấm TiemOCam.apk rồi Cài đặt.',mac:'Đang tải. Xong thì mở TiemOCam-macOS.dmg, kéo app vào Applications.',lin:'Đang tải. Xong thì mở file vừa tải để cài.',ios:'Muốn có biểu tượng ở màn hình chính: bấm Chia sẻ, chọn Thêm vào MH chính.'}[c];
if(L){const b=document.createElement('div'),x=document.createElement('button');b.className='cai';b.setAttribute('role','status');b.append(Object.assign(document.createElement('p'),{textContent:L}));x.type='button';x.textContent='Đã hiểu';x.onclick=()=>b.remove();b.append(x);$('app').before(b);history.replaceState(null,'',location.pathname+location.hash)}}
// Cập nhật: có món mới là hiện nút, bấm một lần là xong, không phải cài lại
{let moi=null,dang=false,luc=0;const v0=D.v,dem=o=>{const c=new Set(D.sp.map(p=>p.ma));return o.sp.filter(p=>!p.an&&!c.has(p.ma)).length};
const thanh=(t,nut,lam)=>{document.querySelector('.cn-b')?.remove();const b=document.createElement('div'),x=document.createElement('button'),d=document.createElement('button');b.className='cai cn-b';b.setAttribute('role','status');b.append(Object.assign(document.createElement('p'),{textContent:t}));x.type=d.type='button';x.textContent=nut;x.className='cn-n';x.onclick=()=>lam(b,x);d.className='cn-x';d.textContent='Đóng';d.onclick=()=>b.remove();b.append(x,d);document.body.append(b);return b};
let nut=null;if(TRONG){document.querySelectorAll('.tai').forEach(x=>x.remove());nut=document.createElement('button');nut.type='button';nut.className='tai cn';nut.textContent='Cập nhật';document.querySelector('.top').append(nut)}
const nap=(b,x)=>{if(x){x.disabled=true;x.textContent='Đang cập nhật…'}if(moi)ghi('cn-tu',D.sp.map(p=>p.ma));navigator.serviceWorker?.getRegistration?.().then(r=>r?.update()).catch(()=>{});setTimeout(()=>location.reload(),350)};
const xet=async tay=>{if(!v0||dang||!tay&&Date.now()-luc<6e4)return;dang=true;luc=Date.now();try{const r=await fetch(location.pathname+'?cn='+Date.now(),{cache:'no-store'});if(!r.ok)throw 0;const o=JSON.parse(new DOMParser().parseFromString(await r.text(),'text/html').getElementById('data').textContent);
if(o.v&&o.v!==v0){const lanDau=moi!==o.v;moi=o.v;const n=dem(o);if(nut){nut.classList.add('co');nut.dataset.so=n||'!';nut.setAttribute('aria-label',n?`Cập nhật, ${n} món mới`:'Cập nhật')}if(tay)nap(null,nut);else if(lanDau)thanh(n?`Có ${n} món mới trên shop.`:'Shop có bản mới.','Cập nhật',nap)}
else if(tay)thanh('Bạn đang dùng bản mới nhất.','Xong',b=>b.remove())}catch{if(tay)thanh('Chưa kết nối được. Bạn kiểm tra mạng rồi bấm lại.','Thử lại',()=>xet(true))}dang=false};
if(nut)nut.onclick=()=>moi?nap(null,nut):xet(true);
if(v0){const cu=doc('cn-tu',null)||(TRONG?doc('cn-da',null):null);if(cu){const s=new Set(cu),n=D.sp.filter(p=>!p.an&&!s.has(p.ma)).length;if(n)thanh(`Đã cập nhật xong, thêm ${n} món mới.`,'Xem món mới',b=>{b.remove();const k=()=>document.querySelector('.ke')?.scrollIntoView();if(muc()!=='san-pham'){location.hash='san-pham';setTimeout(k,60)}else k()})}
try{localStorage.removeItem('cn-tu')}catch{}ghi('cn-da',D.sp.map(p=>p.ma));setInterval(()=>document.hidden||xet(),3e5);document.addEventListener('visibilitychange',()=>document.hidden||xet());addEventListener('focus',()=>xet());addEventListener('online',()=>xet())}}
if('serviceWorker'in navigator&&location.hostname.endsWith('github.io'))navigator.serviceWorker.register('sw.js').catch(()=>{});
const hot=window.claude?.hot;hot?.snapshot?.(()=>S);hot?.ready?.(d=>{if(d&&d.cat){Object.assign(S,d);ve()}});
(async()=>{try{const u=await window.claude?.use?.('user');if(await u?.isOwner()){chu=true;ve()}}catch{}})();
}
