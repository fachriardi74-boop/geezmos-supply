TRANSISI HALAMAN: TIRAI HITAM + LOGO GEEZMO'S SUPPLY

- Saat pindah halaman, tirai hitam naik dari bawah menutup layar (logo + tulisan GEEZMO'S SUPPLY muncul di tengah),
  lalu halaman baru terbuka saat tirai bergeser ke atas.
- Menggantikan View Transition (cross-fade) yang lama. Hanya memakai transform/opacity sehingga ringan di HP.
- Elemen tirai (.pt-curtain) ada tepat setelah <body> di keenam halaman; gayanya di akhir style.css,
  logikanya di fungsi smoothPageNavigation di script.js. Logo memakai logo-geezmo.png yang sudah ada.
- Warna tirai: ubah gradien #161616 -> #000 pada .pt-curtain di style.css.
- Mati otomatis bagi pengguna dengan "reduce motion".
