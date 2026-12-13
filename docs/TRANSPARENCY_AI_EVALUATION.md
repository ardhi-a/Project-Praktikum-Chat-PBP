# Transparansi Penggunaan AI dan Evaluasi Kode — Chatly

## 1. Penggunaan AI dalam Pengembangan
Dalam proses pengembangan aplikasi Chatly, AI digunakan sebagai alat bantu untuk memahami konsep pemrograman, memberikan saran implementasi, membantu menemukan kesalahan kode, melakukan debugging, dan memberikan alternatif solusi.
AI membantu dalam memberikan contoh kode, menjelaskan fungsi setiap bagian program, serta memberikan arahan ketika ditemukan kendala selama proses pengembangan.
Namun, pengembang tetap berperan aktif dalam proses pengerjaan. Pengembang mencoba dan menerapkan kode secara langsung, mengidentifikasi permasalahan yang terjadi, memeriksa kesesuaian solusi, serta memberikan koreksi ketika saran AI tidak sesuai dengan kondisi proyek.

### Persentase Penggunaan AI
- **Kontribusi AI: 60%**
- **Kontribusi pengembang: 40%**

Persentase tersebut merupakan estimasi berdasarkan keterlibatan selama proses pengembangan, bukan hasil pengukuran otomatis.
Kontribusi pengembang mencakup proses memahami kode, melakukan implementasi, menguji fitur, mengidentifikasi kesalahan, memberikan arahan kepada AI, dan mengevaluasi hasil yang diberikan.
Dengan demikian, AI berperan sebagai alat bantu pengembangan, sedangkan keputusan akhir dan pengujian implementasi tetap dilakukan oleh pengembang.


## 2. Contoh Prompt yang Digunakan
Berikut beberapa contoh prompt yang digunakan selama pengembangan Chatly:

### 2.1 Pengembangan Backend
> Bantu periksa fungsi pada ChatController agar dapat mengirim pesan teks dan gambar serta memberikan HTTP status code yang sesuai.

### 2.2 Validasi Data
> Bantu tambahkan validasi nomor telepon agar hanya menerima 10–15 digit angka dan validasi nama agar tidak mengandung angka.

### 2.3 Autentikasi
> Jelaskan bagaimana JWT digunakan untuk memvalidasi identitas pengguna ketika mengakses endpoint API.

### 2.4 Perbaikan Frontend
> Bantu periksa JavaScript pada fitur chat agar pesan yang dikirim dapat ditampilkan dan diperbarui pada halaman percakapan.


## 3. Evaluasi Hasil Kode dari AI
Setiap kode atau saran yang diperoleh dari AI dievaluasi sebelum diterapkan ke dalam proyek.
Evaluasi dilakukan dengan cara:
1. Memeriksa kesesuaian kode dengan struktur proyek Chatly.
2. Memahami fungsi setiap bagian kode.
3. Memeriksa kemungkinan kesalahan logika.
4. Menyesuaikan kode dengan kebutuhan aplikasi.
5. Melakukan pengujian menggunakan aplikasi dan Postman.


## 4. Contoh Evaluasi dan Perbaikan

### Kasus 1 — Penanganan Respons Error
**Saran AI:** Menambahkan `return;` setelah respons error agar fungsi berhenti ketika terjadi kesalahan.
**Evaluasi:** Saran tersebut sesuai karena proses tidak seharusnya dilanjutkan setelah respons error dikirim.
**Perbaikan:** Menambahkan `return;` pada cabang penanganan error yang memerlukannya.

### Kasus 2 — Validasi Nomor Telepon
**Saran AI:** Menggunakan regular expression untuk memeriksa format nomor telepon.
**Evaluasi:** Validasi diperlukan agar nomor telepon tidak mengandung huruf atau karakter yang tidak diperbolehkan.
**Perbaikan:** Menggunakan pola validasi `/^\+?[0-9]{10,15}$/` pada frontend dan backend.
**Pengujian:** Nomor telepon tidak valid seperti `08ABC123` ditolak dengan HTTP status 422.

### Kasus 3 — Validasi Nama Pengguna
**Saran AI:** Memeriksa agar nama pengguna tidak mengandung angka.
**Evaluasi:** Validasi perlu diterapkan pada sisi server agar tidak hanya bergantung pada pemeriksaan frontend.
**Perbaikan:** Menambahkan validasi nama pada UserController.
**Pengujian:** Nama `Ardhia123` ditolak dengan HTTP status 422.

### Kasus 4 — Validasi Upload Gambar
**Saran AI:** Menambahkan pemeriksaan tipe file dan batas ukuran gambar sebelum file disimpan.
**Evaluasi:** Validasi diperlukan agar pengguna tidak dapat mengunggah file sembarangan atau gambar yang ukurannya melebihi batas.
**Perbaikan:** Menambahkan pemeriksaan MIME type dan batas ukuran maksimal 1 MB pada fungsi upload gambar di ChatController.
**Pengujian menggunakan Postman:**
- Gambar valid dengan ukuran di bawah 1 MB berhasil diunggah dengan status 200.
- File gambar yang melebihi 1 MB ditolak dengan status 413.
- File TXT ditolak dengan status 400.

### Kasus 5 — Penggunaan HTTP Status Code
**Saran AI:** Menggunakan HTTP status code yang sesuai dengan kondisi respons API.
**Evaluasi:** Penggunaan status code yang tepat diperlukan agar frontend dapat membedakan keberhasilan proses dan jenis kesalahan yang terjadi.
**Perbaikan:** Menyesuaikan respons API berdasarkan kondisi, misalnya:
- 200 untuk permintaan berhasil.
- 201 untuk data berhasil dibuat.
- 401 untuk autentikasi tidak valid.
- 404 ketika data atau pengguna tidak ditemukan.
- 409 ketika terjadi konflik data.
- 422 ketika input tidak memenuhi validasi.
- 500 ketika terjadi kesalahan server.
**Pengujian:** Menguji berbagai kondisi menggunakan Postman, termasuk pengiriman pesan, pencarian pengguna, validasi input, dan autentikasi.


## 5. Kesimpulan
AI membantu proses pengembangan Chatly, terutama dalam memahami kode, menyelesaikan masalah pemrograman, dan memberikan alternatif solusi.
Namun, keputusan akhir implementasi tetap dilakukan oleh pengembang. Kode yang digunakan diperiksa, disesuaikan, dan diuji untuk memastikan kesesuaiannya dengan kebutuhan aplikasi.