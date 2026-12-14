# 💬 Chatly — Aplikasi Chat Berbasis Web

Aplikasi pesan sederhana (*simple messaging application*) yang dikembangkan untuk **Praktikum Pemrograman Berbasis Platform (PBP)** — CPK 2 (Frontend HTML CSS JS) dan CPK 3 (Backend PHP).

Pengguna dapat mendaftar, login, mengelola kontak, serta mengirim dan menerima pesan teks maupun gambar. Frontend dibangun dengan **HTML, CSS, dan JavaScript murni**, sedangkan backend dengan **PHP native** (tanpa framework) dan **MariaDB**.

---

## 📑 Daftar Isi

1. [Teknologi](#-teknologi)
2. [Status Fitur](#-status-fitur)
3. [Struktur Project](#-struktur-project)
4. [Cara Menjalankan](#-cara-menjalankan)
5. [Dokumentasi API](#-dokumentasi-api)
6. [Validasi dan HTTP Status Code](#-validasi-dan-http-status-code)
7. [Dokumentasi Tambahan](#-dokumentasi-tambahan)
8. [Kepatuhan terhadap Ketentuan Praktikum](#-kepatuhan-terhadap-ketentuan-praktikum)
9. [Pengembang](#-pengembang)

---

## 🛠️ Teknologi

| Teknologi | Kegunaan |
|---|---|
| HTML5, CSS3 (murni) | Struktur dan tampilan antarmuka |
| JavaScript native | Interaksi UI dan komunikasi dengan API (`fetch`) |
| PHP native (8.4 – 8.5) | Backend dan REST API |
| MariaDB 10+ | Penyimpanan data |
| JWT (`firebase/php-jwt`) | Autentikasi pengguna |
| Apache (Laragon) | Web server |
| Postman / RapidAPI | Pengujian endpoint |
| Git & GitHub | Version control |

> Satu-satunya pustaka pihak ketiga adalah `php-jwt`, yang memang diizinkan oleh ketentuan praktikum. Tidak ada Bootstrap, Tailwind, React, Laravel, atau pustaka lain.

---

## ✨ Status Fitur

### Backend

- [x] Koneksi database MariaDB (PDO).
- [x] Registrasi pengguna dengan **ID unik hasil generasi** (`bin2hex(random_bytes(16))`).
- [x] Password hashing (`password_hash()`).
- [x] Login dan JWT (generate, verifikasi, dan proteksi endpoint).
- [x] CRUD kontak (tambah, lihat, ubah, hapus) per akun pengguna.
- [x] Verifikasi nomor telepon kontak ke database saat kontak ditambah atau diubah.
- [x] Pengiriman pesan antar-pengguna dan pengambilan riwayat percakapan (teks dan gambar).
- [x] Upload gambar dengan validasi MIME type (JPG, PNG, GIF) dan ukuran maksimal 1 MB.
- [x] Penghapusan akun (beserta pesan dan kontak terkait, dalam satu transaksi).
- [x] Validasi nomor telepon (angka saja) dan nama (tanpa angka) di sisi server.
- [x] HTTP status code semantik (200, 201, 400, 401, 404, 409, 413, 422, 500).
- [x] **Eager loading** pada daftar kontak dan pesan terakhir (query batch `IN (...)`, bukan JOIN).
- [ ] Pencegahan *race condition* pada registrasi bersamaan (locking / validasi atomik).

### Frontend

- [x] Halaman registrasi (dengan upload foto profil), login, dan halaman utama chat.
- [x] Daftar kontak, pencarian kontak, dan tampilan percakapan.
- [x] Tambah, ubah, dan hapus kontak yang terhubung ke backend.
- [x] Kirim pesan teks dan gambar.
- [x] Validasi formulir di sisi klien (nomor telepon, nama, tipe dan ukuran gambar).
- [x] **Lazy loading** pada gambar di dalam pesan (`loading="lazy"`).
- [ ] Tombol hapus akun di antarmuka (endpoint backend sudah tersedia).
- [ ] Progressive Web App (PWA).
- [ ] Firebase Remote Notification.

---

## 📁 Struktur Project

```text
Chat-App-PHP-HTML-Javascript/
│
├── backend/
│   ├── Controllers/
│   │   ├── AccountController.php   # Hapus akun
│   │   ├── AuthController.php      # Login
│   │   ├── ChatController.php      # Kirim/ambil pesan, upload gambar
│   │   ├── ContactsController.php  # CRUD kontak
│   │   └── UserController.php      # Registrasi
│   ├── bootstrap/                  # Env loader, autoload, helper response JSON
│   ├── lib/                        # DB, Router, JWTAuth, php-jwt
│   ├── models/
│   │   └── User.php
│   ├── routes/
│   │   └── api.php                 # Definisi endpoint
│   ├── storage/                    # Gambar yang diunggah (dibuat otomatis)
│   ├── .env.example
│   ├── .htaccess
│   └── index.php                   # Entry point API
│
├── frontend/
│   ├── css/style.css
│   ├── js/
│   │   ├── login.js
│   │   ├── register.js
│   │   └── script.js
│   ├── index.html
│   ├── login.html
│   └── register.html
│
├── docs/
│   ├── ARCHITECTURE_DECISION.md        # Keputusan arsitektur
│   ├── PENGERJAAN_HARIAN.md            # Catatan harian dan estimasi durasi
│   └── TRANSPARENCY_AI_EVALUATION.md   # Persentase AI, prompt, evaluasi kode
│
├── backup.sql                      # Dump database
├── .gitignore
└── README.md
```

---

## 🚀 Cara Menjalankan

### Prasyarat

- [Laragon](https://laragon.org/) (atau XAMPP) dengan **Apache** dan **MariaDB 10+**
- **PHP 8.4 – 8.5** dengan ekstensi `pdo_mysql` dan `fileinfo` aktif
- Git
- Browser Chrome atau Firefox versi terbaru

### 1. Clone repository

Folder tujuan **harus bernama `Chat-App-PHP-HTML-Javascript`**, karena alamat API di frontend (`API_BASE_URL`) memakai nama folder tersebut. Dari dalam folder `www` Laragon (biasanya `C:\laragon\www`):

```bash
cd C:\laragon\www
git clone https://github.com/ardhi-a/Project-Praktikum-Chat-PBP.git Chat-App-PHP-HTML-Javascript
```

> Jika ingin memakai nama folder lain, ubah konstanta `API_BASE_URL` di tiga file: `frontend/js/login.js`, `frontend/js/register.js`, dan `frontend/js/script.js`.

### 2. Siapkan database

1. Jalankan Laragon, lalu aktifkan **Apache** dan **MariaDB**.
2. Impor `backup.sql` (file ini sudah membuat database `chat-app` beserta tabelnya).

   Lewat terminal:

   ```bash
   mysql -u root -p < backup.sql
   ```

   Atau lewat HeidiSQL / phpMyAdmin: pilih menu *Import* / *Run SQL file* lalu pilih `backup.sql`.

> **Catatan:** jika muncul error `Unknown collation: 'utf8mb4_0900_ai_ci'` di MariaDB, ganti semua `utf8mb4_0900_ai_ci` di `backup.sql` menjadi `utf8mb4_general_ci`, lalu impor ulang.

### 3. Konfigurasi environment

Salin `backend/.env.example` menjadi `backend/.env`:

```bash
copy backend\.env.example backend\.env      # Windows
cp backend/.env.example backend/.env        # Linux / macOS
```

Sesuaikan isinya:

```env
DB_HOST=127.0.0.1
DB_PORT=3306
DB_NAME=chat-app
DB_USER=root
DB_PASS=

JWT_SECRET=isi_dengan_string_acak_milik_sendiri
JWT_EXPIRE=3600
```

- `JWT_SECRET` wajib diisi dengan string acak milik sendiri.
- `JWT_EXPIRE` adalah masa berlaku token dalam detik.
- File `.env` sudah masuk `.gitignore`, **jangan** diunggah ke repository.

### 4. Pastikan folder upload dapat ditulis

Gambar disimpan di `backend/storage/`. Folder ini dibuat otomatis saat upload pertama, tetapi pastikan Apache punya izin menulis di folder `backend/`.

### 5. Cek backend

Buka alamat berikut. Responsnya harus `"API is running"`:

```text
http://127.0.0.1/Chat-App-PHP-HTML-Javascript/backend/api/health
```

### 6. Buka aplikasi

| Halaman | Alamat |
|---|---|
| Registrasi | `http://127.0.0.1/Chat-App-PHP-HTML-Javascript/frontend/register.html` |
| Login | `http://127.0.0.1/Chat-App-PHP-HTML-Javascript/frontend/login.html` |
| Chat | `http://127.0.0.1/Chat-App-PHP-HTML-Javascript/frontend/index.html` |

### 7. Alur pemakaian

1. Buka halaman **registrasi**, daftarkan **dua akun** (nomor telepon 10–15 digit, nama tanpa angka, password minimal 8 karakter, foto profil JPG/PNG/GIF maksimal 1 MB).
2. **Login** dengan salah satu akun.
3. Klik **+ Tambah Kontak**, lalu masukkan nama dan nomor telepon akun kedua.
4. Pilih kontak, lalu kirim pesan teks atau gambar.
5. Login dengan akun kedua (di jendela/browser lain) untuk membaca dan membalas pesan.

> Data pengguna di `backup.sql` hanya data uji. Kata sandinya tidak diketahui, jadi buat akun baru lewat halaman registrasi.

---

## 📡 Dokumentasi API

Semua request dan response memakai **JSON** (kecuali upload gambar yang memakai `FormData`). Endpoint bertanda 🔒 membutuhkan header `Authorization: Bearer <token>`.

Format response:

```json
{
  "status": 200,
  "message": "Pesan hasil proses",
  "data": {}
}
```

| Method | Endpoint | Auth | Keterangan |
|---|---|---|---|
| GET | `/api/health` | — | Cek API dan koneksi database |
| POST | `/api/users` | — | Registrasi pengguna |
| POST | `/api/login` | — | Login, mengembalikan token JWT |
| GET | `/api/me` | 🔒 | Verifikasi token |
| DELETE | `/api/account` | 🔒 | Hapus akun beserta pesan dan kontaknya |
| GET | `/api/contacts` | 🔒 | Daftar kontak beserta pesan terakhir |
| POST | `/api/contacts` | 🔒 | Tambah kontak berdasarkan nomor telepon |
| PUT | `/api/contacts` | 🔒 | Ubah nama dan/atau nomor kontak |
| DELETE | `/api/contacts` | 🔒 | Hapus kontak |
| POST | `/api/chat/send` | 🔒 | Kirim pesan |
| GET | `/api/chat/messages?user_id=...` | 🔒 | Ambil riwayat percakapan |
| POST | `/api/chat/image` | — | Upload gambar (`FormData`, field `image`) |

### Contoh request

**Registrasi** — `POST /api/users`

```json
{
  "name": "Ardhia",
  "phone": "081234567890",
  "password": "password123",
  "profile_picture": "/storage/nama-file.jpg"
}
```

**Login** — `POST /api/login`

```json
{ "phone": "081234567890", "password": "password123" }
```

**Tambah kontak** — `POST /api/contacts`

```json
{ "phone": "081199887766", "contact_name": "Budi" }
```

**Ubah kontak** — `PUT /api/contacts`

```json
{ "contact_id": 1, "contact_name": "Budi Santoso", "phone": "081199887766" }
```

**Hapus kontak** — `DELETE /api/contacts`

```json
{ "contact_id": 1 }
```

**Kirim pesan** — `POST /api/chat/send`

```json
{ "receiver_id": "ID_PENERIMA", "message": "Halo!", "image": null }
```

---

## ✅ Validasi dan HTTP Status Code

| Validasi | Aturan |
|---|---|
| Nomor telepon (registrasi) | 10–15 digit angka, boleh diawali `+` |
| Nomor telepon (kontak) | Angka saja, dan harus terdaftar sebagai pengguna |
| Nama | Tidak boleh mengandung angka |
| Password | Minimal 8 karakter |
| Gambar | Hanya JPG, PNG, GIF (dicek dari isi file) dan maksimal 1 MB |

| Status | Arti | Contoh kasus |
|---|---|---|
| 200 | OK | Login berhasil, data berhasil diambil |
| 201 | Created | Registrasi, kontak, atau pesan berhasil dibuat |
| 400 | Bad Request | Body bukan JSON valid, file bukan gambar |
| 401 | Unauthorized | Token tidak ada, tidak valid, atau kedaluwarsa; login salah |
| 404 | Not Found | Pengguna, kontak, atau penerima tidak ditemukan |
| 409 | Conflict | Nomor telepon atau kontak sudah terdaftar |
| 413 | Payload Too Large | Gambar lebih dari 1 MB |
| 422 | Unprocessable Entity | Data gagal validasi |
| 500 | Internal Server Error | Kesalahan server atau database |

---

## 📚 Dokumentasi Tambahan

| Dokumen | Isi |
|---|---|
| [`docs/ARCHITECTURE_DECISION.md`](docs/ARCHITECTURE_DECISION.md) | Alur pembuatan proyek, keputusan teknis, alternatif, dan kendala |
| [`docs/TRANSPARENCY_AI_EVALUATION.md`](docs/TRANSPARENCY_AI_EVALUATION.md) | Persentase penggunaan Generative AI (±60%), contoh prompt, dan evaluasi kode |
| [`docs/PENGERJAAN_HARIAN.md`](docs/PENGERJAAN_HARIAN.md) | Catatan pengerjaan harian dan estimasi durasi |
| [`backup.sql`](backup.sql) | Dump database untuk pengujian |

---

## 📋 Kepatuhan terhadap Ketentuan Praktikum

- Frontend dan backend dipisahkan tegas (`frontend/` dan `backend/`).
- Frontend memakai HTML, CSS, dan JavaScript murni tanpa library atau framework.
- Backend memakai PHP native tanpa framework (hanya `php-jwt` yang diizinkan).
- Komunikasi client-server memakai `fetch` dengan JSON atau FormData, dan server mengembalikan JSON.
- ID pengguna dihasilkan secara acak, bukan auto-increment.
- Penggunaan Generative AI dideklarasikan lengkap dengan persentase dan contoh prompt.
- Pengerjaan harian dicatat dengan estimasi durasi.

---

## 👩‍💻 Pengembang

**Ardhia Rahma Narulita**

- Program Studi: Teknik Informatika
- Mata Kuliah: Praktikum Pemrograman Berbasis Platform
- Repository: [Project-Praktikum-Chat-PBP](https://github.com/ardhi-a/Project-Praktikum-Chat-PBP)

---

*Dikembangkan sebagai bagian dari tugas praktikum Pemrograman Berbasis Platform.*