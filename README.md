# Harmoni Alumni UBTH 2026 — starter website

Website ini khusus untuk registrasi dan verifikasi alumni UBTH. Tidak ada pembayaran.
Mahasiswa aktif tetap menggunakan KTM melalui prosedur check-in terpisah di lokasi acara.

## Isi paket
- `index.html`, `styles.css`, `app.js`: tampilan website dan formulir.
- `assets/`: empat gambar/logo/poster yang diberikan.
- `api/`: kerangka endpoint serverless, sengaja belum menerima data sampai database dan penyimpanan dokumen privat disiapkan.

## Data formulir
Nama lengkap, program studi, tahun kelulusan, email, WhatsApp, dan foto ijazah/SKL.
Program studi: S1 Farmasi, D3 Keperawatan, D3 TLM, D3 RO, S1 Kewirausahaan,
S1 Bisnis Digital, S1 Teknologi Pangan, S1 Administrasi Rumah Sakit, Apoteker, Ners.

## Informasi acara dari poster
Selasa, 15 Desember 2026, pukul 15.00 WIB, BTH Convention Hall.
Gratis khusus alumni dan mahasiswa UBTH. Guest star sesuai poster: DJ Cibi x Holiswing,
Raisa Zona Project, Supergas feat. DJ Cibiy.

## Sebelum dipakai publik
Backend belum diaktifkan. Untuk keamanan, dokumen ijazah/SKL harus masuk ke private object storage,
bukan folder publik. Database perlu menyimpan status `pending`, `approved`, `rejected`, dan `checked_in`.
Akses dashboard harus dilindungi autentikasi panitia; jangan memakai password bersama yang ditanam
di JavaScript. Buat e-ticket QR hanya setelah verifikasi, dan validasi QR di server agar tidak
bisa dipakai dua kali. Batasi akses dokumen hanya untuk panitia berwenang dan tetapkan masa retensi
serta penghapusan dokumen setelah kebutuhan verifikasi selesai.

## Menjalankan tampilan awal
Jalankan folder ini melalui server lokal (misalnya `npx serve .`) lalu buka alamat lokal yang ditampilkan.
Endpoint `/api/register` dan `/api/status` masih mengembalikan 503 sampai backend dikonfigurasi.
