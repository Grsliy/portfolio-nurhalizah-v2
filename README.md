# Portofolio Nurhalizah Salzabila Tappi (v2)

Situs portofolio satu halaman dengan dua bahasa, Inggris (index.html) dan Korea (ko.html). Tampilannya mengikuti template portofolio sinematik dari duingzforge.site, dengan isi diganti data Nurhalizah. Situs dibangun dengan React 19 dan Framer Motion 12, lalu digabung oleh esbuild menjadi berkas statis untuk GitHub Pages.

## Struktur

| Lokasi | Isi |
|---|---|
| [src/content/en.js](src/content/en.js) | Seluruh teks halaman Inggris, daftar proyek, pengalaman, dan kontak |
| [src/content/ko.js](src/content/ko.js) | Teks yang sama dalam bahasa Korea, dengan struktur persis sama |
| [src/app.jsx](src/app.jsx) | Komponen halaman dari template, membaca teks dari berkas content |
| [src/loop.jsx](src/loop.jsx) | Bagian interaktif cara kerja pengendali skripsi |
| [src/styles.css](src/styles.css) | Gaya bawaan template |
| [src/i18n.css](src/i18n.css) | Tambahan untuk tombol bahasa, huruf Korea, dan deretan proyek |
| [src/extra.css](src/extra.css) | Gaya bagian skripsi dan ukuran teks kecil |
| [scripts/build.mjs](scripts/build.mjs) | Build dua kali, sekali per bahasa |
| [Asset/img/](Asset/img/) | Potret, foto proyek, dan favicon |
| [.github/workflows/pages.yml](.github/workflows/pages.yml) | Build dan deploy otomatis ke GitHub Pages |

Hasil build masuk ke Asset/dist/ dan tidak ikut di-commit. GitHub Actions membuatnya ulang setiap kali ada push ke main.

## Panduan Mengubah Isi

Hampir semua perubahan cukup dilakukan di en.js dan ko.js. Ubah keduanya bersamaan agar kedua bahasa tetap sama isinya.

- Kontak. Email dan tautan LinkedIn diatur di bagian contact pada kedua berkas content. Email juga tertulis di bagian noscript pada index.html dan ko.html. GitHub baru tampil setelah isian url diisi.
- CV. Simpan PDF di Asset/cv/, lalu isi cv dengan path-nya, misalnya ./Asset/cv/cv-nurhalizah.pdf. Selama cv kosong, tombol unduh CV dan Resume disembunyikan.
- Proyek. Setiap entri di projects punya type, category, year, period, title, role, problem, work, tools, image, dan renders. Isian problem, work, tools, dan result tampil di jendela detail. Hapus result apabila belum ada hasilnya. Setiap gambar di renders punya caption, dan type diisi render apabila gambarnya lebih dari satu. Isian focus mengatur bagian foto yang terlihat di kartu. Entri dengan featured: true tampil paling depan. Semua entri berada di satu deretan yang dapat digeser, dan tombol Show All menampilkannya sekaligus dalam grid.
- Cara kerja pengendali skripsi. Teksnya ada di bagian loop. Isian project di sana harus sama persis dengan title proyek skripsi, karena tombolnya membuka proyek tersebut.
- Milestone. Isian project pada milestones harus sama persis dengan title salah satu proyek, karena tombolnya membuka proyek tersebut.
- Angka di hero dihitung otomatis dari data. Jumlah proyek adalah semua entri selain kategori pelatihan, jumlah peran diambil dari experiences, dan jumlah pelatihan dari kategori Training (Inggris) atau 교육 (Korea).
- Gambar baru disimpan di Asset/img/, lalu dirujuk dengan IMG + 'nama-berkas.jpg'.

## Pratinjau Lokal

Prasyarat: Node.js 20 atau lebih baru.

```
npm install
npm run build
python -m http.server 8000
```

Setelah itu buka http://localhost:8000 untuk versi Inggris dan http://localhost:8000/ko.html untuk versi Korea.

## Deploy

Di Settings → Pages repo, pilih Source: GitHub Actions. Sesudah itu setiap push ke main menjalankan [pages.yml](.github/workflows/pages.yml), yang memasang dependensi, menjalankan build, lalu menerbitkan index.html, ko.html, dan Asset/. Progresnya terlihat di tab Actions.

## Rujukan

- Template tampilan: portfolio kit dari duingzforge.site (contoh pemilik: Renando). Foto, sertifikat, logo, CV, dan kontak milik contoh tersebut tidak digunakan.
- Huruf: Anton, Manrope, dan Caveat dari Google Fonts, Pretendard untuk teks Korea.
- Ikon: lucide-react.
