# Architecture Decision Record (ADR) — Chatly

## 1. Gambaran Umum Sistem

Chatly merupakan aplikasi chatting berbasis web yang memungkinkan pengguna melakukan registrasi, login, mengelola kontak, serta mengirim dan menerima pesan teks maupun gambar.

Sistem dibangun menggunakan pemisahan frontend dan backend agar pengelolaan antarmuka dan proses bisnis dapat dilakukan secara terstruktur.

## 2. Teknologi yang Digunakan

| Komponen | Teknologi |
|---|---|
| Frontend | HTML, CSS, JavaScript |
| Backend | Native PHP |
| Database | MariaDB |
| Autentikasi | JSON Web Token (JWT) |
| Web Server | Apache melalui Laragon |

## 3. Keputusan Arsitektur

### 3.1 Pemisahan Frontend dan Backend
**Keputusan:** Memisahkan kode frontend dan backend ke dalam direktori yang berbeda.
**Alasan:** Pemisahan ini mempermudah pengembangan, pemeliharaan, dan pengujian aplikasi.
**Implementasi:**
- Frontend menyimpan halaman HTML, CSS, dan JavaScript.
- Backend menangani API, autentikasi, validasi, dan komunikasi dengan database.
- Frontend berkomunikasi dengan backend menggunakan HTTP request.

### 3.2 Penggunaan REST API
**Keputusan:** Menggunakan endpoint API untuk menghubungkan frontend dengan backend.
**Alasan:** Komunikasi melalui API membuat frontend dan backend tidak bergantung pada proses rendering halaman yang sama.

### 3.3 Autentikasi Menggunakan JWT
**Keputusan:** Menggunakan JSON Web Token untuk autentikasi pengguna.
**Alasan:** JWT digunakan untuk membawa identitas pengguna yang telah berhasil login ketika mengakses endpoint yang membutuhkan autentikasi.

### 3.4 Penggunaan MariaDB
**Keputusan:** Menggunakan MariaDB sebagai sistem manajemen basis data.
**Alasan:** MariaDB digunakan untuk menyimpan data pengguna, kontak, dan pesan sehingga data dapat dikelola secara terstruktur.

## 3.5 Generated Unique ID untuk Pengguna
**Keputusan:** Menggunakan ID unik yang dihasilkan secara acak ketika pengguna baru melakukan registrasi.
**Implementasi:** Sistem menggunakan fungsi `bin2hex(random_bytes(16))` pada proses pembuatan pengguna di `User::create()`.
**Alasan pemilihan:**
- Menghasilkan ID acak sepanjang 32 karakter hexadecimal.
- Tidak menggunakan angka auto-increment sederhana yang mudah ditebak.
- Mengurangi kemungkinan ID yang sama dihasilkan oleh dua pengguna berbeda.
- Memudahkan identifikasi pengguna melalui ID unik pada proses komunikasi dan pengelolaan data.
**Alternatif yang dipertimbangkan:**
- Auto-increment: mudah diterapkan, tetapi ID berurutan sehingga lebih mudah ditebak.
- Random hexadecimal: dipilih karena menghasilkan ID yang lebih sulit diprediksi.
Dengan pendekatan ini, setiap pengguna memiliki identitas unik yang digunakan dalam sistem Chatly.

### 3.6 Pencegahan Race Condition pada Registrasi
**Masalah:**
Registrasi yang dilakukan secara bersamaan berpotensi menimbulkan race condition ketika beberapa request mencoba membuat pengguna baru pada waktu yang hampir bersamaan. Sistem harus memastikan setiap pengguna memperoleh ID unik.
**Solusi yang diterapkan:**
Sistem menggunakan named lock MariaDB melalui `GET_LOCK('chatly_register', 5)` untuk memastikan proses pembuatan pengguna berjalan secara bergantian.
Di dalam lock, sistem:
1. Memulai transaksi database.
2. Membuat ID menggunakan `bin2hex(random_bytes(16))`.
3. Memeriksa apakah ID sudah digunakan.
4. Mengulangi pembuatan ID apabila ditemukan ID yang sudah ada.
5. Menyimpan pengguna ke database.
6. Melakukan commit transaksi dan melepaskan lock melalui `RELEASE_LOCK()`.
Apabila proses gagal, transaksi dibatalkan menggunakan rollback.
**Hasil pengujian:**
Pengujian dilakukan dengan mengirimkan 10 request registrasi secara bersamaan melalui PowerShell, menggunakan nomor telepon yang berbeda.
Hasil pengujian:
- 10 dari 10 request berhasil.
- Seluruh request menghasilkan HTTP Status 201.
- Seluruh pengguna memperoleh ID berbeda.
- Jumlah ID unik yang diperoleh adalah 10.
- Tidak ditemukan ID duplikat.
**Kesimpulan:**
Penggunaan named lock, transaksi database, dan pemeriksaan ID membantu mencegah benturan ID ketika beberapa registrasi berlangsung secara bersamaan.

## 4. Struktur Proyek

Struktur utama proyek Chatly terdiri dari dua bagian, yaitu frontend dan backend.

- `backend/` — menangani proses server dan API.
  - `bootstrap/` — konfigurasi awal aplikasi.
  - `Controllers/` — menangani proses dan logika aplikasi.
  - `lib/` — menyimpan fungsi pendukung.
  - `models/` — menyimpan komponen model.
  - `routes/` — mendefinisikan endpoint API.
  - `storage/` — menyimpan file yang digunakan aplikasi.
  - `.env` — konfigurasi lingkungan aplikasi.
  - `index.php` — entry point backend.
- `docs/` — menyimpan dokumentasi proyek, termasuk keputusan arsitektur.
- `frontend/` — menangani tampilan dan interaksi pengguna.
  - `assets/images/` — menyimpan aset gambar.
  - `css/` — menyimpan stylesheet.
  - `js/` — menyimpan logika JavaScript.
  - `index.html`, `login.html`, dan `register.html` — halaman aplikasi.
- `backup.sql` — file cadangan basis data.
- `README.md` — dokumentasi utama proyek.

## 5. Pertimbangan dan Alternatif

| Keputusan | Alternatif | Pertimbangan |
|---|---|---|
| Native PHP | Laravel | Menggunakan PHP native sesuai kebutuhan praktikum dan struktur proyek. |
| MariaDB | MySQL | MariaDB digunakan sebagai basis data proyek. |
| JWT | Session-based authentication | JWT dipilih untuk autentikasi melalui API. |
| HTML, CSS, JavaScript | Framework frontend | Teknologi native digunakan agar implementasi lebih mudah dipahami dan dikelola. |

## 6. Kesimpulan

Arsitektur Chatly menggunakan pendekatan pemisahan frontend dan backend dengan komunikasi melalui REST API. Native PHP digunakan untuk proses backend, MariaDB untuk penyimpanan data, dan JWT untuk autentikasi pengguna.

Keputusan tersebut diambil untuk menghasilkan aplikasi chatting yang terstruktur, mudah dikembangkan, dan sesuai dengan kebutuhan praktikum.

## 7. Kendala dan Pertimbangan Teknis Selama Pengembangan

### 7.1 Integrasi Frontend dan Backend
**Kendala:** Pada awal pengembangan, frontend dan backend perlu disesuaikan agar komunikasi melalui API berjalan dengan baik. Beberapa proses seperti login, pengambilan daftar kontak, dan pengiriman pesan membutuhkan pengelolaan respons API yang tepat.
**Alternatif yang dipertimbangkan:**
- Menggabungkan proses frontend dan backend dalam satu halaman PHP.
- Memisahkan frontend dan backend dengan komunikasi melalui REST API.
**Keputusan:** Memilih pemisahan frontend dan backend menggunakan REST API.
**Alasan:** Struktur tersebut membuat pengembangan antarmuka dan proses backend lebih terorganisasi serta memudahkan pengujian endpoint menggunakan Postman.

### 7.2 Pengelolaan Autentikasi Pengguna
**Kendala:** Sistem harus dapat mengenali pengguna yang sedang login ketika melakukan permintaan ke endpoint yang membutuhkan autentikasi.
**Alternatif yang dipertimbangkan:**
- Menggunakan session PHP.
- Menggunakan JSON Web Token (JWT).
**Keputusan:** Menggunakan JWT.
**Alasan:** JWT memungkinkan frontend menyertakan token pada permintaan API sehingga backend dapat memvalidasi identitas pengguna.

### 7.3 Validasi dan Pengunggahan Gambar
**Kendala:** Sistem chatting tidak hanya mengirim pesan teks, tetapi juga harus menangani file gambar. Pengunggahan file perlu dibatasi agar file yang tidak sesuai tidak diterima.
**Alternatif yang dipertimbangkan:**
- Menerima file tanpa pemeriksaan format dan ukuran.
- Melakukan validasi format serta ukuran file sebelum penyimpanan.
**Keputusan:** Menerapkan validasi file gambar dengan batas ukuran maksimal 1 MB.
**Alasan:** Validasi membantu mencegah file yang tidak sesuai format dan file berukuran terlalu besar masuk ke sistem.

### 7.4 Penanganan Kesalahan API
**Kendala:** Setiap proses API memiliki kemungkinan kegagalan yang berbeda, seperti autentikasi tidak valid, data tidak ditemukan, input tidak sesuai, dan kesalahan server.
**Alternatif yang dipertimbangkan:**
- Menggunakan satu status code untuk seluruh kondisi.
- Menggunakan HTTP status code sesuai jenis keberhasilan atau kesalahan.
**Keputusan:** Menggunakan HTTP status code yang sesuai dengan kondisi respons.
**Alasan:** Frontend dapat mengenali jenis hasil permintaan dengan lebih jelas dan memberikan penanganan yang sesuai kepada pengguna.

## 8. Kesimpulan Keputusan Arsitektur

Keputusan arsitektur Chatly dibuat dengan mempertimbangkan kebutuhan aplikasi, kemudahan pengembangan, keamanan, serta kemudahan pengujian.

Setiap alternatif dipertimbangkan sebelum implementasi dipilih. Pengembangan dilakukan secara bertahap dan hasil implementasi diperiksa melalui pengujian langsung maupun menggunakan Postman.