# 💬 Chatly — Aplikasi Chat Berbasis Web

Aplikasi komunikasi berbasis web yang dikembangkan sebagai bagian dari pemenuhan tugas mata kuliah **Pemrograman Berbasis Platform (PBP)**.

Chatly dirancang untuk menyediakan layanan komunikasi antar pengguna melalui sistem pesan online dengan frontend menggunakan teknologi web native dan backend menggunakan PHP Native.

---

## 📌 Tentang Project

Chatly merupakan aplikasi pesan sederhana yang dikembangkan untuk memungkinkan pengguna membuat akun, melakukan autentikasi, serta berkomunikasi dengan pengguna lain.

Project ini menerapkan konsep pemrograman berbasis platform, komunikasi client-server, REST API, pengelolaan database, dan autentikasi pengguna menggunakan JSON Web Token (JWT).

## 🛠️ Teknologi yang Digunakan

| Teknologi | Kegunaan |
|---|---|
| HTML5 | Struktur halaman web |
| CSS3 | Tampilan dan desain antarmuka |
| JavaScript Native | Interaksi dan komunikasi dengan API |
| PHP Native | Pengembangan backend dan REST API |
| MariaDB | Penyimpanan dan pengelolaan data |
| JSON | Format pertukaran data |
| JWT | Autentikasi dan verifikasi pengguna |
| Apache | Web server melalui Laragon |
| Postman | Pengujian endpoint API |
| Git & GitHub | Version control dan pengelolaan kode |

---

## ✨ Fitur dan Progress Pengembangan

### Backend

- [x] Koneksi database MariaDB.
- [x] Registrasi pengguna.
- [x] Validasi nomor telepon.
- [x] Pencegahan nomor telepon duplikat.
- [x] Password hashing menggunakan `password_hash()`.
- [x] Login pengguna.
- [x] Generate JSON Web Token (JWT).
- [x] Verifikasi JWT.
- [x] Endpoint pengecekan identitas pengguna (`GET /api/me`).
- [x] Upload gambar melalui endpoint backend.
- [x] Pengiriman pesan antar pengguna.
- [x] Pengambilan riwayat percakapan.
- [ ] Proteksi seluruh endpoint yang membutuhkan autentikasi.
- [ ] CRUD kontak.
- [ ] Penghapusan akun.
- [ ] Validasi dan pengelolaan seluruh kebutuhan foto profil.

### Frontend

- [x] Halaman utama aplikasi chat.
- [x] Halaman registrasi.
- [x] Halaman login.
- [x] Tampilan antarmuka percakapan.
- [x] Formulir pengiriman pesan.
- [ ] Pengelolaan kontak yang terintegrasi dengan backend.
- [ ] Integrasi penuh tampilan percakapan dengan data backend.

*Checklist akan diperbarui seiring perkembangan project dan hasil pengujian.*

---

## 📁 Struktur Project

```text
Chat-App-PHP-HTML-Javascript/
│
├── backend/
│   ├── Controllers/
│   │   ├── AuthController.php
│   │   ├── UserController.php
│   │   └── ChatController.php
│   │
│   ├── bootstrap/
│   │   ├── index.php
│   │   ├── loadEnv.php
│   │   └── response.php
│   │
│   ├── lib/
│   │   ├── DB.php
│   │   ├── Router.php
│   │   ├── JWTAuth.php
│   │   └── php-jwt/
│   │
│   ├── models/
│   │   └── User.php
│   │
│   ├── routes/
│   │   └── api.php
│   │
│   ├── storage/
│   │
│   ├── .env.example
│   ├── .htaccess
│   └── index.php
│
├── frontend/
│   ├── css/
│   │   └── style.css
│   │
│   ├── js/
│   │   ├── script.js
│   │   ├── login.js
│   │   └── register.js
│   │
│   ├── index.html
│   ├── login.html
│   └── register.html
│
├── .gitignore
└── README.md
```

---

## ⚙️ Instalasi dan Konfigurasi

### 1. Clone Repository

Buka terminal dan jalankan:

```bash
git clone https://github.com/ardhi-a/Project-Praktikum-Chat-PBP.git
```

### 2. Pindahkan Project

Letakkan folder hasil clone di direktori `www` Laragon.

Contoh lokasi:

```text
C:\laragon\www\Chat-App-PHP-HTML-Javascript
```

### 3. Buat Database

Jalankan Laragon, kemudian aktifkan Apache dan MySQL/MariaDB.

Buat database dengan nama:

```sql
CREATE DATABASE `chat-app`;
```

Pastikan tabel database sudah disiapkan sesuai struktur yang digunakan aplikasi.

### 4. Konfigurasi Environment

Salin file:

```text
backend/.env.example
```

menjadi:

```text
backend/.env
```

Kemudian sesuaikan konfigurasi database dan JWT Secret:

```env
DB_HOST=127.0.0.1
DB_PORT=3306
DB_NAME=chat-app
DB_USER=root
DB_PASS=

JWT_SECRET=your_own_random_secret
JWT_EXPIRE=3600
```

**Catatan:**
- Sesuaikan konfigurasi dengan lingkungan database masing-masing.
- Gunakan JWT Secret acak milik sendiri.
- Jangan mengunggah file `.env` ke repository publik.
- File `.env.example` digunakan sebagai contoh konfigurasi tanpa menyimpan informasi rahasia.

### 5. Jalankan Laragon

Aktifkan Apache dan MySQL/MariaDB melalui Laragon.

Pastikan versi PHP yang digunakan adalah PHP 8.4 atau versi yang sesuai dengan ketentuan praktikum.

### 6. Akses Aplikasi

Halaman login:

```text
http://localhost/Chat-App-PHP-HTML-Javascript/frontend/login.html
```

Halaman registrasi:

```text
http://localhost/Chat-App-PHP-HTML-Javascript/frontend/register.html
```

Halaman utama:

```text
http://localhost/Chat-App-PHP-HTML-Javascript/frontend/index.html
```

Backend Health Check:

```text
http://localhost/Chat-App-PHP-HTML-Javascript/backend/api/health
```

---

## 🧪 Pengujian API

Pengujian endpoint backend dilakukan menggunakan Postman dengan format pertukaran data JSON dan autentikasi Bearer Token untuk endpoint yang memerlukannya.

| Method | Endpoint | Keterangan |
|---|---|---|
| GET | `/api/health` | Pemeriksaan API dan koneksi database |
| POST | `/api/users` | Registrasi pengguna |
| POST | `/api/login` | Login pengguna |
| GET | `/api/me` | Verifikasi JWT dan identitas pengguna |
| POST | `/api/chat/send` | Mengirim pesan |
| GET | `/api/chat/messages` | Mengambil riwayat pesan |
| POST | `/api/chat/image` | Upload gambar |

### Contoh Pengujian Pengiriman Pesan

Endpoint:

```text
POST /api/chat/send
```

Contoh request body:

```json
{
  "receiver_id": "ID_PENERIMA",
  "message": "Halo, ini pesan pengujian Chatly!"
}
```

### Contoh Pengujian Riwayat Pesan

Endpoint:

```text
GET /api/chat/messages?user_id=ID_PENERIMA
```

Pengujian dilakukan untuk memastikan pesan yang dikirim dapat disimpan dan riwayat percakapan dapat diambil kembali dari database.

---

## 📋 Persyaratan dan Dokumentasi Project

Project ini dikembangkan dengan memperhatikan ketentuan praktikum, antara lain:

- Pemisahan folder frontend dan backend.
- Penggunaan HTML, CSS, dan JavaScript native.
- Penggunaan PHP Native tanpa framework backend.
- Penggunaan komunikasi client-server melalui HTTP.
- Penggunaan JSON sebagai format pertukaran data.
- Pengelolaan database relasional.
- Penerapan autentikasi menggunakan JWT.
- Pengelolaan kode menggunakan Git dan GitHub.

Dokumentasi tambahan yang disiapkan:

- `backup.sql` — cadangan struktur dan data database.
- Catatan aktivitas dan estimasi durasi pengerjaan.
- Dokumentasi penggunaan Generative AI, termasuk persentase penggunaan dan contoh prompt yang digunakan.
- Dokumentasi keputusan arsitektur sesuai kebutuhan praktikum.

---

## 🎯 Tujuan Pengembangan

Project ini bertujuan untuk menerapkan konsep-konsep berikut:

- Pemisahan frontend dan backend.
- Komunikasi client-server menggunakan HTTP.
- Pengembangan REST API dengan format JSON.
- Pengelolaan database relasional.
- Autentikasi dan otorisasi menggunakan JWT.
- Pengelolaan data pengguna, kontak, dan pesan.
- Penerapan praktik pengembangan perangkat lunak menggunakan Git.

---

## 👩‍💻 Pengembang

**Ardhia Rahma Narulita**

- Program Studi: Teknik Informatika
- Mata Kuliah: Pemrograman Berbasis Platform
- Repository: [Project-Praktikum-Chat-PBP](https://github.com/ardhi-a/Project-Praktikum-Chat-PBP)

---

*Developed as part of the Pemrograman Berbasis Platform course project.*