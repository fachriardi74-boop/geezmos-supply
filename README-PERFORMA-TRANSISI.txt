PERBAIKAN PERFORMA TRANSISI HALAMAN — DESEMBER 2026

Penyebab lag sebelumnya:
1. Transisi halaman memakai filter: blur() pada snapshot seluruh halaman (sangat berat bagi GPU/CPU HP).
2. Animasi ganda: View Transition (root) + animasi pageIn di <body> berjalan bersamaan.
3. Header memakai backdrop-filter: blur() dan animasi height saat scroll (memicu layout ulang).
4. Dua sistem reveal berjalan bersamaan pada elemen yang sama (CSS + Web Animations API).
5. Banner 3780x1890 px (746 KB) dan will-change berlebihan membuat layer GPU besar.
6. Progress bar scroll mengubah width (layout) di setiap event scroll.

Perbaikan:
- Transisi halaman kini cross-fade opacity saja (180 ms dan 260 ms), tanpa blur/transform.
- Header diberi view-transition-name sehingga diam di tempat saat pindah halaman.
- Fallback browser lama: fade opacity ringan; animasi tak berujung dijeda saat pindah halaman.
- Prefetch halaman tujuan (Speculation Rules + fallback JS) sehingga pindah halaman terasa instan.
- backdrop-filter header dihapus, animasi height header dihapus.
- Progress bar memakai transform: scaleX().
- Reveal saat scroll disatukan menjadi satu sistem; class dilepas setelah selesai.
- Tilt kartu produk di-throttle dengan requestAnimationFrame.
- Glow blur(75px) diganti gradien radial.
- Banner diperkecil menjadi 2400x1200 px (kualitas visual tetap tajam).
- Atribut decoding="async" dan fetchpriority="high" (banner) ditambahkan.
- Tetap menghormati prefers-reduced-motion.

Catatan: cross-document View Transitions & prefetch bekerja saat situs dibuka lewat http(s)
(GitHub Pages), bukan saat dibuka langsung sebagai file:// dari folder.
