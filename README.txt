GEEZMO'S SUPPLY — WEBSITE DEMO

CARA MENJALANKAN
1. Ekstrak file ZIP.
2. Buka folder geezmos_supply_website.
3. Klik dua kali index.html atau buka dengan browser.
4. Website dapat dibuka di laptop dan HP (responsive).

ISI WEBSITE
- Beranda dan identitas toko
- Tentang Kami
- Katalog 3 produk dengan nama, deskripsi, dan harga dummy
- Keranjang belanja interaktif (tambah, kurang, hapus, dan tersimpan di browser)
- Checkout melalui WhatsApp dengan rincian barang dan total
- Kebijakan pengiriman, retur/refund, privasi, pembayaran
- Kontak, tautan media sosial, dan formulir email

WAJIB DIGANTI SEBELUM DIPUBLIKASIKAN
- Nomor WhatsApp checkout: 6285702836057 (konstanta WA_NUMBER di script.js)
- Email: hello@geezmossupply.com (di index.html dan script.js)
- Alamat toko
- Nama/foto/deskripsi/harga produk
- Link Instagram dan TikTok
- Sesuaikan kebijakan toko dengan aturan bisnis sebenarnya.

CATATAN PENTING
- Data saat ini dummy untuk rancangan tugas.
- Keranjang dan checkout hanya simulasi front-end; belum terhubung database, payment gateway, atau sistem stok.
- Form kontak membuka aplikasi email, bukan menyimpan data ke server.
- Tombol admin/database tidak disertakan karena perlu backend dan autentikasi.
- HTTPS aktif setelah website diunggah ke hosting/domain yang menyediakan SSL.
- Untuk memenuhi unsur legalitas, tambahkan NIB hanya jika benar-benar tersedia dan valid.

FOTO PRODUK YANG SUDAH DIPASANG
- produk-kaos-putih.jpg
- produk-tote-bag.jpg
- produk-kaos-hitam.jpg

Harga di katalog adalah harga contoh/dummy. Silakan ubah sesuai harga resmi produk.

PEMBARUAN VERSI INI
- Tampilan animasi masuk, efek hover, dan reveal saat scroll.
- Ikon keranjang di navigasi membuka panel keranjang.
- Jumlah barang dan total harga diperbarui otomatis.
- Isi keranjang disimpan di browser pengunjung menggunakan localStorage.
- Nomor WhatsApp checkout sudah diatur ke 6285702836057 (ubah di WA_NUMBER pada script.js bila perlu).


PEMBARUAN INFINITE SCROLL
- Banner koleksi produk bergerak horizontal secara terus-menerus (infinite loop).
- Foto produk menggunakan aset kaos putih, tote bag, dan kaos hitam yang tersedia di ZIP.
- Animasi berhenti sementara saat kursor berada di atas banner.
- Di perangkat dengan preferensi reduced motion, animasi otomatis dinonaktifkan.


PEMBARUAN INTERAKTIF & ANIMASI
- Scroll progress bar di bagian atas halaman.
- Header memiliki efek blur dan bayangan saat halaman digulir.
- Tombol kembali ke atas muncul setelah pengunjung menggulir halaman.
- Foto katalog dapat diklik untuk membuka pratinjau layar penuh (lightbox).
- Tombol tambah keranjang memberi animasi konfirmasi.
- Kartu produk memiliki efek tilt ringan saat pointer digerakkan (desktop).
- Hover effect pada kartu, tombol, navigasi, dan bagian layanan.
- Tetap menghormati pengaturan reduced motion perangkat pengguna.


PEMBARUAN BAGIAN ABOUT OUR STORE
- Menambahkan editorial showcase berisi tiga foto produk asli dari aset website.
- Menambahkan panel teks brand untuk mengisi ruang kosong dan memperkuat identitas visual.
- Efek hover zoom lembut pada foto produk.
- Layout responsif untuk tablet dan ponsel.


MOBILE RESPONSIVE FIX
- Hero banner uses its original 2:1 aspect ratio on phones and tablets, so the full artwork is visible without cropping.
- Product marquee cards use a 4:5 aspect ratio and object-fit: contain on mobile, preserving the full product poster/photo.
- Hero overlay typography and buttons are resized for narrow screens.
- Desktop styling and the existing infinite-scroll / interactive features are preserved.


FITUR PILIHAN SIZE KAOS
- Produk Geezmo Graphic Tee — White dan Geezmo Basic Tee — Black memiliki pilihan ukuran S, M, L, dan XL.
- Pengunjung wajib memilih ukuran sebelum menambahkan kaos ke keranjang.
- Ukuran tercantum pada ringkasan keranjang dan pesan checkout WhatsApp.
- Tote bag tidak memiliki pilihan ukuran.


PERBAIKAN INFINITE SCROLL — NOVEMBER 2026
- Jumlah kartu produk dalam satu putaran kini otomatis menyesuaikan lebar layar.
- Dua kelompok foto dibuat identik dan jarak animasi dihitung berdasarkan lebar aktual kelompok pertama.
- Menghindari ruang kosong di sisi kanan dan jeda saat transisi foto terakhir ke foto pertama.
- Saat ukuran layar berubah (resize/orientasi HP), marquee dibangun ulang secara otomatis.
