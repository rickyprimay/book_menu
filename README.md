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

## Deploy ke Hostinger Web Hosting Premium

Project ini sudah dikonfigurasi dengan `output: 'export'` di `next.config.ts` sehingga `npm run build` menghasilkan folder static `out/`.

### Cara 1: Upload Manual ke `public_html`
1. Jalankan `npm run build` untuk membuat folder `out/`.
2. Zip **isi** folder `out/` (termasuk `index.html`, `_next/`, `images/`, dan `.htaccess`).
3. Buka **Hostinger hPanel → Files → File Manager → `public_html`**, upload zip lalu **Extract**.

### Cara 2: Otomatis via GitHub Actions
Workflow sudah tersedia di `.github/workflows/deploy-hostinger.yml`. Tambahkan **Repository Secrets** berikut di GitHub (**Settings → Secrets and variables → Actions**):
- `FTP_SERVER` (host/IP FTP dari hPanel → *Files → FTP Accounts*)
- `FTP_USERNAME`
- `FTP_PASSWORD`

Setiap kali push ke branch `main`, GitHub Actions akan otomatis build `out/` dan mengirimkannya ke `public_html/`.
