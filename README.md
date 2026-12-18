# DuitKu (DompetKu)

Aplikasi keuangan pribadi (PWA) berbahasa Indonesia. Satu halaman HTML, data tersimpan lokal di perangkat, bisa offline.

## Pasang di GitHub Pages
1. Buat repo, unggah semua isi folder ini ke branch `main`.
2. Settings -> Pages -> Source: Deploy from a branch -> `main` / `(root)`.
3. Buka `https://<username>.github.io/<nama-repo>/` lalu "Tambahkan ke layar utama".

## Catatan
- Data hanya ada di browser pemakai (localStorage + IndexedDB). Gunakan Pengaturan -> Backup data (JSON) secara berkala.
- Scan struk memakai Tesseract.js dari CDN; butuh internet saat pertama dipakai.
- Logo bank/e-wallet berupa lencana bergaya merek, bukan logo resmi.
