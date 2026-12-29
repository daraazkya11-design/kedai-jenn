// ===== RUMUS AKUNTANSI BIAYA KEDAI JENN =====
const KONVERSI = { gram: 1, kg: 1000, ml: 1, liter: 1000, buah: 1 };
const jumlahkan = (daftar, f) => daftar.reduce((total, x) => total + f(x), 0);

// Biaya bahan = harga beli x (pemakaian / jumlah beli), satuan disamakan dulu
const biayaBahan = b => b.harga * (b.pakai * KONVERSI[b.satPakai]) / (b.beli * KONVERSI[b.satBeli]);
const hitungBBB = produk => jumlahkan(produk.bahan, biayaBahan);

// Upah bulanan dibagi hari produksi (1 kali produksi per hari)
const biayaUpah = (t, hari) => t.sistem === 'per bulan' ? t.upah / hari : t.upah;
// BTKL hanya bagian Produksi. Bagian Penjualan = biaya penjualan (bukan HPP)
const hitungBTKL = (tk, hari) => jumlahkan(tk.filter(t => t.bagian === 'Produksi'), t => biayaUpah(t, hari));
const hitungJual = (tk, hari) => jumlahkan(tk.filter(t => t.bagian === 'Penjualan'), t => biayaUpah(t, hari));

// Overhead: bulanan dibagi hari, minyak dibagi jumlah produksi yang memakainya
const biayaOverhead = (o, hari) =>
  o.cara === 'per bulan' ? o.jumlah / hari :
  o.cara === 'untuk beberapa produksi' ? o.jumlah / o.umur : o.jumlah;
const hitungBOP = (bop, hari) => jumlahkan(bop, o => biayaOverhead(o, hari));

function hitungHPP(data, produk) {
  const BBB = hitungBBB(produk);
  const BTKL = hitungBTKL(data.tk, data.hari);
  const BOP = hitungBOP(data.bop, data.hari);
  const total = BBB + BTKL + BOP;                    // Total HPP
  const unit = total / produk.n;                     // HPP per unit
  const laba = produk.harga - unit;                  // Laba kotor per unit
  const margin = laba / produk.harga * 100;          // Margin (%)
  const penjualan = produk.n * produk.harga;
  const labaKotor = penjualan - total;
  const biayaJual = hitungJual(data.tk, data.hari);
  return { BBB, BTKL, BOP, total, unit, laba, margin, penjualan, labaKotor, biayaJual };
}
