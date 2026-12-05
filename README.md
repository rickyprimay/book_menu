# book_menu

Buku menu digital interaktif bergaya vintage untuk kedai kopi (**Lusia Coffee & Roastery**), dibangun menggunakan **Next.js (App Router + Turbopack)**, **TypeScript (TSX)**, dan **react-pageflip**.

## Fitur Utama

- **Tampilan Buku Menu 3D (`react-pageflip`)**: Tampilan 2 halaman terbuka (*spread*) di desktop/tablet dan otomatis 1 halaman responsif di mobile, lengkap dengan navigasi tombol, tab bab, maupun gestur geser (*swipe* / tarik sudut halaman).
- **Skala Proporsional Non-Scrollable**: Buku menyesuaikan ukuran layar secara dinamis (`100dvh`) tanpa scrollbar di dalam halaman.
- **Dukungan Foto & Ilustrasi Vintage**: Foto menu berbingkai melengkung (*arch frame*) & thumbnail, dilengkapi ilustrasi SVG custom.
- **Detail & Catatan Rasa**: Ketuk item menu mana saja untuk melihat foto besar, profil rasa, kadar kafein, serta harga Panas/Dingin.
- **Mode Daftar Cepat**: Pencarian langsung & filter kategori untuk menelusuri seluruh menu dengan cepat.

## Menjalankan Secara Lokal

```bash
npm install
npm run dev
```

Buka [http://localhost:3000](http://localhost:3000) di browser.
