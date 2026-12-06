ANIMASI TAMBAHAN — DESEMBER 2026
(Semua hanya memakai transform/opacity/clip-path agar tetap ringan dan tidak membuat transisi halaman lag lagi.)

1. Judul (h1/h2): kata-kata naik satu per satu dari balik masker.
2. Garis pemisah judul seksi "menggambar" dari kiri ke kanan.
3. Foto produk & foto About: tirai terbuka dari atas + zoom-out halus.
4. Hero: zoom masuk perlahan (Ken Burns), parallax tipis saat scroll (desktop), teks/tombol overlay meluncur naik, panah tombol bergerak halus.
5. Foto di bagian About memiliki parallax ringan.
6. Bintang ✳ pada marquee berputar pelan.
7. Tombol (btn, Explore, Belanja Sekarang) bergerak magnetik mengikuti kursor (desktop).
8. Klik "+" di katalog: foto produk TERBANG ke ikon keranjang, badge membal, ikon keranjang bergoyang.
9. Toast meluncur masuk; item keranjang muncul bergantian.
10. Link teks menyapu garis bawah dari kiri; logo footer berputar saat hover.

Semua animasi dimatikan otomatis bagi pengguna dengan "reduce motion".
Mengurangi/menonaktifkan: hapus bagian "ANIMASI TAMBAHAN" di akhir style.css dan script.js.


KOMPONEN BARU (terinspirasi bagian "The Geezmo's Motion", tetapi bentuknya berbeda)
A. TEKS BERJALAN (.kinetic) — beranda (index.html) & Produk (produk.html)
   Dua baris teks raksasa bergerak berlawanan arah (satu solid, satu outline). Berhenti saat di-hover,
   dan miring tipis mengikuti kecepatan scroll.
B. LENCANA BERPUTAR (.spin-band) — Detail Produk (detail-produk.html) & Kontak (kontak.html)
   Teks melingkar yang berputar mengelilingi logo, cincin putus-putus berputar terbalik, dan tiga label
   melayang. Versi terang (kebalikan dari bagian orbit yang gelap). Berputar lebih cepat saat di-hover.
Teks, label, dan tautan tiap bagian bisa diubah langsung di file HTML masing-masing.


UPDATE: TOMBOL BULAT + ANIMASI KERANJANG + KURSOR
- Tombol "+" (tambah ke keranjang) dan tombol -/+ jumlah di keranjang kembali berbentuk lingkaran.
- Tombol "+" berubah jadi ✓ + cincin denyut HANYA jika produk benar-benar masuk. Jika ukuran kaos belum dipilih, dropdown bergetar.
- Total harga (drawer & halaman keranjang) bergulir naik/turun ke nilai baru.
- Hapus item: baris meluncur keluar dulu sebelum hilang.
- Kursor kustom (desktop/mouse): cincin mengikuti kursor, membesar di atas link/tombol, dan berubah jadi lingkaran "VIEW" di atas foto produk.


GALAXY V2 (detail-produk.html)
- Medan bintang kini satu <canvas> (.galaxy-canvas) yang membentang dari area tengah sampai kanan, berada di belakang teks.
  Sisi kiri difade dengan mask CSS agar tulisan THE tidak tertutup. Ubah persentase di .galaxy-field (--gx) untuk mengatur seberapa dekat ke teks.
- Isi: ~130 debu halus, ~85 bintang kecil, ~16 bintang besar berhalo, ~10 kilau 4 sudut, lengan spiral yang berputar sangat pelan,
  komet (melintas tiap 4,5–8 detik), dan objek kosmik (planet bercincin, bulan + satelit, asteroid, cincin kecil).
- Nebula diperluas ke kiri dengan dua lapisan gradien yang bergerak pelan (tanpa filter blur).
- Animasi berhenti saat tab tersembunyi, saat section keluar layar, dan saat pindah halaman.
- prefers-reduced-motion: hanya satu frame statis, tanpa komet.
- Perbaikan: kata "COLLECTION." sebelumnya tak terlihat (stroke currentColor + color transparent = transparan). Kini garis tepi eksplisit.
  Ukuran judul sedikit dikecilkan agar tidak bertabrakan dengan patung; masker kata tidak lagi memotong tanda titik.


GALAXY V3 — tema gelap di Tentang Kami (bagian "The Geezmo's Motion")
- Mesin galaksi di script.js kini dipakai dua tema: LIGHT (detail-produk.html) dan DARK (tentang.html).
  Parameter tiap tema ada di objek THEMES (warna, kepadatan, posisi objek).
- Versi gelap: bintang/komet putih, nebula keabu-abuan, lengan spiral di sekitar logo, planet bercincin, bulan, asteroid.
- Bagian kiri (tempat judul) dipudarkan dengan mask (--gx di .galaxy-dark) agar teks tetap terbaca; di HP yang dipudarkan bagian atas.


FIX BANNER BERANDA
- Logo G di kiri banner terpotong karena gambar diperbesar (scale 1.015 bawaan + scale 1.08 dari efek parallax) dan diposisikan di tengah.
- Kini: tanpa scale permanen, gambar rata kiri (object-position:0% 50%), animasi zoom berporos di kiri, dan parallax hanya geser vertikal
  (banner diberi ruang lebih 22px di atas/bawah). Logo G dan tulisan GEEZMO'S selalu utuh; di layar sempit yang terpotong adalah sisi kanan.


FIX "GEPENG" DI HP (detail-produk.html)
- style.css punya aturan umum .motion-core{height:176px} (untuk halaman Tentang) yang ikut menimpa bola patung di Detail Produk.
  Lebar bola 48% (±58px di HP) tetapi tinggi terkunci 176px -> bola tinggi dan gepeng. Kini .catalog-motion .motion-core{height:auto}
  sehingga aspect-ratio 1:1 berlaku di semua ukuran layar.
- Garis tepi tulisan COLLECTION. di HP ditipiskan (1px) agar huruf tidak terlihat menumpuk.
