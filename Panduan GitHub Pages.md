# JEF Group — RKAT 2027 Document Hub

Portal dokumen statis tanpa framework, database, API, atau instalasi dependency.

## Struktur File
- `index.html` — Struktur halaman utama (header, hero, workspace, footer).
- `styles.css` — Pengaturan tampilan compact, animasi, dan custom cursor.
- `data.js` — **Khusus daftar divisi dan tautan Google Drive/Slides/Sheets** (edit file ini untuk menambah atau mengubah link).
- `app.js` — Logika interaktif (buka/tutup menu Annual Report & Annual Plan, pencarian, filter, salin link, animasi, dan custom cursor).

## Publikasi GitHub Pages
1. Buat repository GitHub, misalnya `rkat-2027`.
2. Upload keempat file (`index.html`, `styles.css`, `data.js`, `app.js`) ke root repository.
3. Buka Settings > Pages > Build and deployment. Pilih Deploy from a branch, branch `main`, folder `/ (root)`, lalu Save.
4. Gunakan URL yang diberikan GitHub Pages, umumnya `https://USERNAME.github.io/rkat-2027/`.

## Perbarui Tautan
Buka `data.js`. Cari `const divisions = [`. Tiap divisi memiliki properti `masterDrive`, `report.deck`, `report.sheet`, `plan.deck`, dan `plan.sheet`. Masukkan alamat HTTPS di antara tanda kutip lalu simpan/commit perubahan. Status, hitungan, dan progress bar akan berubah otomatis. Untuk menambah divisi, salin blok template yang ada di bagian bawah `data.js`.

## Data Awal
- HCP: 4/4 tautan materi tersedia.
- PGA: 4/4 tautan materi tersedia.
- Finance: 1/4 tautan materi tersedia. Report deck, report sheet dan plan sheet belum diberikan.
- Master Drive: ketiga tautan belum diberikan.
- Total: 9 dari 12 tautan materi terisi (tidak menghitung Master Drive).

## Privasi
GitHub Pages pada konfigurasi umum menghasilkan situs yang dapat diakses publik. Label internal dan meta `noindex` bukan autentikasi. Jangan mengubah izin Google Workspace menjadi publik apabila dokumen bersifat internal. Portal ini tidak memiliki login.

## Uji Lokal
Buka `index.html` langsung di browser (tidak perlu server). Pastikan `styles.css`, `data.js`, dan `app.js` berada di folder yang sama dengan `index.html`.
