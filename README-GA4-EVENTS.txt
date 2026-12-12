GA4 EVENTS — DESEMBER 2026 (ID: G-S4NFG07E9G)
Kode ada di akhir script.js (blok "GA4: event e-commerce & interaksi"). Tidak mengubah logika keranjang.

Event                 Kapan terkirim                                                   Halaman
view_item_list        daftar produk tampil                                             Produk
add_to_cart           klik "+" dan produk benar-benar masuk keranjang                  Produk
add_to_cart_blocked   klik "+" tapi ukuran kaos belum dipilih (reason=size_required)    Produk
view_item             foto produk dibuka (lightbox)                                    Produk
view_cart             drawer keranjang dibuka / halaman Keranjang dibuka (jika isi)    Semua / Keranjang
remove_from_cart      klik hapus item                                                  Drawer / Keranjang
begin_checkout        klik "Checkout via WhatsApp" (checkout_method=whatsapp)          Drawer / Keranjang
generate_lead         formulir kontak dikirim (isi formulir TIDAK dikirim ke GA)       Kontak
click_whatsapp        klik tautan wa.me atau tombol Checkout via WhatsApp             Semua / Keranjang
cta_click             klik tombol ajakan (Explore Collection, Belanja Sekarang, dll)   Semua

Semua event e-commerce memakai currency=IDR dan items (item_id, item_name, price, quantity, item_variant=ukuran, item_category).
Setiap event membawa parameter page_type (home/products/cart/contact/...).

CEK DI GA4: buka situs dengan ?ga_debug=1 di URL (contoh: .../produk.html?ga_debug=1),
lalu lihat GA4 > Admin > DebugView. Event juga tercetak di Console browser dengan awalan [GA4].
Agar event muncul di laporan konversi: GA4 > Admin > Events > aktifkan "Mark as key event"
untuk begin_checkout, generate_lead (dan add_to_cart bila diinginkan).
Jika ingin parameter custom (page_type, reason, checkout_method, cta_text) muncul di laporan:
GA4 > Admin > Custom definitions > Create custom dimension (scope: Event).

CATATAN: checkout WhatsApp langsung menuju 6285702836057 (085702836057). Nomor diatur di satu tempat: konstanta WA_NUMBER di baris atas script.js.
click_whatsapp membawa parameter: link_url, click_location (cart_drawer / cart_page / link), page_type; dari tombol checkout juga value & currency.
