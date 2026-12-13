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

## 4. Struktur Proyek

Struktur utama proyek Chatly terdiri dari dua bagian, yaitu frontend dan backend.

- `backend/` — menangani proses server dan API.
  - `bootstrap/` — konfigurasi awal aplikasi.
  - `Controllers/` — menangani proses dan logika aplikasi.
  - `lib/` — menyimpan fungsi pendukung.
  - `models/` — menyimpan komponen model.
  - `routes/` — mendefinisikan endpoint API.
  - `storage/` — menyimpan file yang digunakan aplikasi.
  - `docs/` — menyimpan dokumentasi keputusan arsitektur.
  - `.env` — konfigurasi lingkungan aplikasi.
  - `index.php` — entry point backend.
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