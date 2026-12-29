const $=i=>document.getElementById(i),esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const rp=n=>(n<0?'-':'')+'Rp'+Math.abs(n).toLocaleString('id-ID',{maximumFractionDigits:2}),pct=n=>n.toLocaleString('id-ID',{maximumFractionDigits:2})+'%';
const awal=()=>({hari:30,periode:'Desember 2026',logo:'',
info:{nama:'Kedai Jenn',pemilik:'Yunita Pratiwi',alamat:'Kuala Kapuas',telepon:'-',jenis:'Kuliner',keterangan:'Usaha risol'},
produk:['coklat','mayo','ayam','sayur'].map((x,i)=>({nama:'Risol '+x,harga:5000,n:70,info:'1 kali produksi per hari',bahan:i?[]:[['Tepung terigu',1,'kg',14500,1,'kg'],['Tepung panir',500,'gram',20000,500,'gram'],['Garam',500,'gram',7500,10,'gram'],['Gula',1,'kg',21000,100,'gram'],['Selai coklat',250,'gram',32000,100,'gram'],['Bubuk coklat',100,'gram',30000,25,'gram']].map(([nama,beli,satBeli,harga,pakai,satPakai])=>({nama,beli,satBeli,harga,pakai,satPakai}))})),
tk:[{nama:'Yunita Pratiwi',peran:'Pemilik, membuat risol',bagian:'Produksi',sistem:'per bulan',upah:0},{nama:'Karyawan',peran:'Menjual risol',bagian:'Penjualan',sistem:'per bulan',upah:1000000}],
bop:[['Gas LPG',25000,'per bulan',1],['Listrik dan air',100000,'per bulan',1],['Kemasan',100000,'per bulan',1],['Minyak goreng (1 liter)',25000,'untuk beberapa produksi',4]].map(([nama,jumlah,cara,umur])=>({nama,jumlah,cara,umur})),
manual:[57050,0,13750,70800,70,1011.43],riwayat:[]});
let D,page='dash',P=0;const role='pemilik';try{D=JSON.parse(localStorage.getItem('kj3'))}catch(e){}D=D||awal();
function toast(t){const e=$('toast');e.textContent=t;e.hidden=false;clearTimeout(e.x);e.x=setTimeout(()=>e.hidden=true,3500)}
function save(t='Berhasil disimpan.'){try{localStorage.setItem('kj3',JSON.stringify(D))}catch(e){t='Gagal menyimpan: penyimpanan browser penuh atau tidak tersedia.'}toast(t);render()}
const U=Object.keys(KONVERSI);
const F={produk:[['nama','Nama produk'],['harga','Harga jual','n'],['n','Jumlah produksi','n'],['info','Informasi produksi']],
bahan:[['nama','Nama bahan'],['beli','Jumlah pembelian','n'],['satBeli','Satuan beli',U],['harga','Harga pembelian','n'],['pakai','Pemakaian per produksi','n'],['satPakai','Satuan pakai',U]],
tk:[['nama','Nama'],['peran','Tugas'],['bagian','Bagian',['Produksi','Penjualan']],['sistem','Sistem upah',['per bulan','per produksi']],['upah','Upah','n']],
bop:[['nama','Jenis biaya'],['jumlah','Jumlah (Rp)','n'],['cara','Cara alokasi',['per bulan','per produksi','untuk beberapa produksi']],['umur','Dipakai berapa produksi','n']],
info:[['nama','Nama usaha'],['pemilik','Pemilik'],['alamat','Alamat'],['telepon','Nomor telepon'],['jenis','Jenis usaha'],['keterangan','Informasi lain']]};
const list=k=>k=='bahan'?D.produk[P].bahan:D[k];
function cek(k,o){if(k=='produk'&&!(o.harga>0&&Number.isInteger(o.n)&&o.n>0))return'Harga harus lebih dari 0 dan jumlah produksi bilangan bulat.';
if(k=='bop'&&!(o.umur>0))return'Jumlah produksi pemakai harus lebih dari 0.';
if(k=='bahan'){const jenis=u=>u=='kg'||u=='gram'?1:u=='buah'?3:2;if(!(o.beli>0))return'Jumlah pembelian harus lebih dari 0.';if(jenis(o.satBeli)!=jenis(o.satPakai))return'Satuan beli dan pakai tidak sejenis.';if(o.pakai*KONVERSI[o.satPakai]>o.beli*KONVERSI[o.satBeli])return'Pemakaian melebihi pembelian. Perbesar jumlah pembelian.'}}
function form(k,i){const d=$('dl'),o=k=='info'?D.info:i==null?{}:list(k)[i];
d.innerHTML=`<form><h3>${i==null&&k!='info'?'Tambah':'Edit'} data</h3>${F[k].map(([f,l,t])=>`<label>${l}${Array.isArray(t)?`<select name="${f}">${t.map(x=>`<option ${x==o[f]?'selected':''}>${x}</option>`).join('')}</select>`:`<input name="${f}" required value="${esc(o[f]??(f=='umur'?1:''))}" ${t?'type="number" min="0" step="any"':''}>`}</label>`).join('')}<button class="p">Simpan</button><button type="button">Batal</button></form>`;
d.querySelector('[type=button]').onclick=()=>d.close();
d.querySelector('form').onsubmit=e=>{e.preventDefault();const x={};for(const[f,,t]of F[k]){const v=e.target.elements[f].value.trim();if(!v)return toast('Gagal: isian wajib diisi.');x[f]=t=='n'?+v:v}
const salah=cek(k,x);if(salah){d.close();return toast('Gagal: '+salah)}
if(k=='info')D.info=x;else if(i==null)list(k).push(k=='produk'?{...x,bahan:[]}:x);else list(k)[i]={...list(k)[i],...x};d.close();save()};d.showModal()}
function tanya(t,ya){const d=$('dl');d.innerHTML=`<form method="dialog"><h3>${t}</h3><button class="p" value="y">Ya, hapus</button><button>Batal</button></form>`;d.returnValue='';d.onclose=()=>{d.onclose=null;d.returnValue=='y'&&ya()};d.showModal()}
const card=(a,b)=>`<div class="card">${a}<div class="v">${b}</div></div>`,cards=a=>`<div class="g">${a.map(x=>card(...x)).join('')}</div>`;
const table=(h,r)=>`<div class="w"><table><tr>${h.map(x=>`<th>${x}</th>`).join('')}</tr>${r.map(x=>`<tr>${x.map(y=>`<td>${y}</td>`).join('')}</tr>`).join('')||`<tr><td colspan="${h.length}">Belum ada data.</td></tr>`}</table></div>`;
const aksi=(k,i)=>role=='pemilik'?`<button data-a="edit" data-k="${k}" data-i="${i}">✏️ Edit</button> <button data-a="del" data-k="${k}" data-i="${i}">🗑️ Hapus</button>`:'';
const tambah=k=>`<div class="bar"><button class="p" data-a="add" data-k="${k}">➕ Tambah</button></div>`;
const pilih=()=>`<div class="bar"><label>Produk<select id="pilih">${D.produk.map((p,i)=>`<option value="${i}" ${i==P?'selected':''}>${esc(p.nama)}</option>`).join('')}</select></label></div>`;
const logo=()=>D.logo?`<img class="logo" src="${D.logo}" alt="Logo">`:'<span style="font-size:3rem">🥟</span>';
const grafik=a=>{const m=Math.max(1,...a.map(x=>x[1]));return`<div class="cols">${a.map(([l,v])=>`<div>${rp(Math.round(v))}<i style="height:${Math.max(0,v)/m*130}px"></i>${l}</div>`).join('')}</div>`};
const ada=()=>D.produk.filter(p=>p.bahan.length);
const kosong=()=>'<div class="card">Belum ada data bahan baku untuk produk ini. Isi dulu di menu Bahan Baku.</div>';
function baris(){const p=D.produk[P],h=hitungHPP(D,p);return[['Nama produk',p.nama],['Periode produksi',D.periode],['Jumlah produksi',p.n+' buah'],['RINCIAN BBB',''],...p.bahan.map(b=>[`${b.nama} (${b.pakai} ${b.satPakai})`,rp(biayaBahan(b))]),['Total BBB',rp(h.BBB)],['RINCIAN BTKL',''],...D.tk.filter(t=>t.bagian=='Produksi').map(t=>[t.nama,rp(biayaUpah(t,D.hari))]),['Total BTKL',rp(h.BTKL)],['RINCIAN BOP',''],...D.bop.map(o=>[o.nama,rp(biayaOverhead(o,D.hari))]),['Total BOP',rp(h.BOP)],['RINGKASAN',''],['Total biaya produksi',rp(h.total)],['HPP per unit',rp(h.unit)],['Harga jual',rp(p.harga)],['Margin laba kotor',pct(h.margin)],['Estimasi laba kotor',rp(h.labaKotor)],['Biaya penjualan (di luar HPP)',rp(h.biayaJual)]]}
const V={
dash:['📊 Dashboard',()=>{const a=ada(),r=a.map(p=>hitungHPP(D,p)),s=k=>jumlahkan(r,x=>x[k]);return`<div class="card hero"><div><h1>${esc(D.info.nama)}</h1>Aplikasi Perhitungan HPP</div>${logo()}</div>${cards([['Total produksi',jumlahkan(a,p=>p.n)+' buah'],['Bahan baku',rp(s('BBB'))],['Tenaga kerja',rp(s('BTKL'))],['Overhead',rp(s('BOP'))],['Total HPP',rp(s('total'))],['Estimasi laba kotor',rp(s('labaKotor'))]])}<div class="card"><h3>HPP per produk</h3>${table(['Produk','HPP per buah','Harga jual','Laba kotor'],D.produk.map(p=>{const h=hitungHPP(D,p);return[esc(p.nama),p.bahan.length?rp(h.unit):'Belum ada data',rp(p.harga),p.bahan.length?rp(h.labaKotor):'-']}))}</div><div class="card"><h3>Biaya produksi dan keuntungan</h3>${grafik([['BBB',s('BBB')],['BTKL',s('BTKL')],['BOP',s('BOP')],['Laba kotor',s('labaKotor')]])}</div>`}],
info:['🏪 Identitas',()=>`<h1>Identitas Perusahaan</h1><div class="card">${logo()}${table(['Keterangan','Isi'],F.info.map(([f,l])=>[l,esc(D.info[f])]))}${role=='pemilik'?'<p><button class="p" data-a="info">✏️ Edit identitas</button></p><label>Unggah logo<input type="file" id="up" accept="image/*"></label>'+(D.logo?'<button data-a="nologo">Hapus logo</button>':''):''}<p><small>Author: Dara Azkya. Versi 2026.001</small></p></div>`],
produk:['🥟 Produk',()=>`<h1>Produk</h1>${tambah('produk')}<div class="card">${table(['Nama','Harga jual','Produksi','Informasi','Aksi'],D.produk.map((p,i)=>[esc(p.nama),rp(p.harga),p.n,esc(p.info),aksi('produk',i)]))}</div>`],
bahan:['🥣 Bahan Baku',()=>`<h1>Biaya Bahan Baku (BBB)</h1>${pilih()}${cards([['Total BBB',rp(hitungBBB(D.produk[P]))]])}${tambah('bahan')}<div class="card">${table(['Bahan','Pembelian','Harga beli','Pemakaian','Biaya','Aksi'],D.produk[P].bahan.map((b,i)=>[esc(b.nama),b.beli+' '+b.satBeli,rp(b.harga),b.pakai+' '+b.satPakai,rp(biayaBahan(b)),aksi('bahan',i)]))}</div>`],
tk:['👩‍🍳 Tenaga Kerja',()=>`<h1>Tenaga Kerja Langsung (BTKL)</h1><div class="card">BTKL adalah upah orang yang membuat produk dan masuk HPP. Gaji penjual adalah biaya penjualan, jadi tidak masuk HPP.</div>${cards([['BTKL per produksi',rp(hitungBTKL(D.tk,D.hari))],['Biaya penjualan per hari',rp(hitungJual(D.tk,D.hari))]])}${tambah('tk')}<div class="card">${table(['Nama','Tugas','Bagian','Sistem','Upah','Aksi'],D.tk.map((t,i)=>[esc(t.nama),esc(t.peran),t.bagian,t.sistem,rp(t.upah),aksi('tk',i)]))}</div>`],
bop:['🔥 Overhead',()=>`<h1>Biaya Overhead Pabrik (BOP)</h1><div class="bar"><label>Hari produksi per bulan<input type="number" id="hari" min="1" max="31" value="${D.hari}"></label></div>${cards([['Total BOP per produksi',rp(hitungBOP(D.bop,D.hari))]])}${tambah('bop')}<div class="card">${table(['Biaya','Jumlah','Cara alokasi','Per produksi','Aksi'],D.bop.map((o,i)=>[esc(o.nama),rp(o.jumlah),o.cara+(o.cara[0]=='u'?' ('+o.umur+'x)':''),rp(biayaOverhead(o,D.hari)),aksi('bop',i)]))}</div>`],
hpp:['🧮 Hitung HPP',()=>{const p=D.produk[P],h=hitungHPP(D,p);return`<h1>Perhitungan HPP</h1>${pilih()}<div class="bar"><label>Jumlah produksi<input type="number" id="n" min="1" step="1" value="${p.n}"></label><label>Periode<input id="periode" value="${esc(D.periode)}"></label></div>${p.bahan.length?cards([['BBB',rp(h.BBB)],['BTKL',rp(h.BTKL)],['BOP',rp(h.BOP)],['Total HPP = BBB + BTKL + BOP',rp(h.total)],[`HPP per unit = total ÷ ${p.n}`,rp(h.unit)]]):kosong()}`}],
margin:['📈 Margin',()=>{const p=D.produk[P],h=hitungHPP(D,p);return`<h1>Margin Keuntungan</h1>${pilih()}<div class="bar"><label>Harga jual per buah<input type="number" id="harga" min="1" value="${p.harga}"></label></div>${p.bahan.length?cards([['HPP per buah',rp(h.unit)],['Laba kotor per buah',rp(h.laba)],['Margin',pct(h.margin)]])+`<div class="card"><progress max="100" value="${Math.max(0,h.margin)}"></progress>${grafik([['HPP',h.unit],['Laba',h.laba],['Harga jual',p.harga]])}<small>Margin = laba kotor per unit ÷ harga jual × 100%</small></div>`:kosong()}`}],
lap:['📄 Laporan',()=>D.produk[P].bahan.length?`${pilih()}<div class="bar"><button data-a="pdf">⬇️ PDF</button><button data-a="xls">⬇️ Excel</button>${window.claude?'':'<button data-a="print">🖨️ Cetak</button>'}</div><div class="card">${logo()}<h1>Laporan HPP ${esc(D.info.nama)}</h1><p>Pemilik: ${esc(D.info.pemilik)}<br>${esc(D.info.alamat)}, telp. ${esc(D.info.telepon)}</p>${table(['Uraian','Nilai'],baris().map(r=>r.map(esc)))}</div>`:pilih()+kosong()],
uji:['✅ Pengujian',()=>{const p=D.produk[P],h=hitungHPP(D,p),app=[h.BBB,h.BTKL,h.BOP,h.total,p.n,h.unit],N=['BBB','BTKL','BOP','Total HPP','Jumlah produksi','HPP per unit'],ok=app.every((v,i)=>Math.abs(v-D.manual[i])<.01);
return`<h1>Pengujian Perhitungan</h1>${pilih()}${cards([['Status',ok?'BERHASIL':'PERLU DIPERIKSA']])}<div class="card">${table(['Komponen','Manual','Aplikasi','Selisih'],N.map((n,i)=>{const f=v=>i==4?v:rp(v);return[n,`<input type="number" step="any" data-m="${i}" value="${D.manual[i]}" aria-label="Manual ${n}">`,f(app[i]),f(Math.round((app[i]-D.manual[i])*100)/100)]}))}<p><button class="p" data-a="uji" data-s="${ok?'BERHASIL':'PERLU DIPERIKSA'}">Simpan ke riwayat</button></p></div><div class="card"><h3>Riwayat pengujian</h3>${table(['Waktu','Produk','Total manual','Total aplikasi','Status','Aksi'],D.riwayat.map((r,i)=>[...r.map(esc),`<button data-a="delu" data-i="${i}">🗑️ Hapus</button>`]))}</div>`}]};
function render(){const keys=Object.keys(V);if(!keys.includes(page))page='dash';if(!D.produk[P])P=0;
$('nav').innerHTML=keys.map(k=>`<button data-p="${k}" class="${k==page?'on':''}">${V[k][0]}</button>`).join('');
$('m').innerHTML=D.produk.length||['produk','info'].includes(page)?V[page][1]():'<div class="card">Belum ada produk. Tambahkan di menu Produk.</div>'}
function unduh(jenis){try{const h=D.info,r=[['Laporan HPP',h.nama],['Pemilik',h.pemilik],['Alamat',h.alamat],['Telepon',h.telepon],...baris()];
if(jenis=='xls'){const w=XLSX.utils.book_new(),s=XLSX.utils.aoa_to_sheet(r);s['!cols']=[{wch:40},{wch:22}];XLSX.utils.book_append_sheet(w,s,'Laporan HPP');XLSX.writeFile(w,'laporan-hpp.xlsx')}
else{const d=new jspdf.jsPDF();let y=16;if(D.logo)d.addImage(D.logo,'PNG',170,8,24,24);d.setFontSize(10);r.forEach(([a,b])=>{if(y>280){d.addPage();y=16}d.text(String(a),14,y);d.text(String(b),125,y);y+=6.5});d.save('laporan-hpp.pdf')}toast('Laporan diunduh.')}catch(e){toast('Gagal mengunduh. Periksa koneksi internet.')}}
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const{p,a,k,i,s}=b.dataset;
if(p){page=p;render()}if(!a)return;
if(a=='add')form(k);if(a=='edit')form(k,+i);if(a=='info')form('info');
if(a=='del')tanya('Hapus data ini?',()=>{list(k).splice(i,1);save('Data dihapus.')});
if(a=='delu')tanya('Hapus riwayat ini?',()=>{D.riwayat.splice(i,1);save('Riwayat dihapus.')});
if(a=='nologo'){D.logo='';save('Logo dihapus.')}
if(a=='uji'){const x=D.produk[P];D.riwayat.unshift([new Date().toLocaleString('id-ID'),x.nama,rp(D.manual[3]),rp(hitungHPP(D,x).total),s]);save('Hasil uji disimpan.')}
if(a=='pdf'||a=='xls')unduh(a);if(a=='print')print()});
document.addEventListener('change',e=>{const t=e.target,v=+t.value,p=D.produk[P];
if(t.id=='pilih'){P=v;render()}
if(t.id=='n'){if(Number.isInteger(v)&&v>0){p.n=v;save()}else{toast('Gagal: isi bilangan bulat lebih dari 0.');render()}}
if(t.id=='harga'){if(v>0){p.harga=v;save()}else{toast('Gagal: harga harus lebih dari 0.');render()}}
if(t.id=='hari'){if(v>=1&&v<=31){D.hari=v;save()}else{toast('Gagal: isi 1 sampai 31 hari.');render()}}
if(t.id=='periode'){D.periode=t.value;save()}
if(t.dataset.m){D.manual[t.dataset.m]=v;save()}
if(t.id=='up'&&t.files[0]){const img=new Image();img.onload=()=>{const c=document.createElement('canvas');c.width=c.height=160;const k=160/Math.max(img.width,img.height);c.getContext('2d').drawImage(img,(160-img.width*k)/2,(160-img.height*k)/2,img.width*k,img.height*k);D.logo=c.toDataURL('image/png');save('Logo diganti.')};img.onerror=()=>toast('Gagal: berkas bukan gambar.');img.src=URL.createObjectURL(t.files[0])}});
render();
