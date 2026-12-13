// =================================
// 1. MENGAMBIL ELEMEN HTML
// =================================

const daftarKontak = document.getElementById("contactList");
// Mengambil semua kontak dari daftar
function ambilDaftarKontak() {
    return daftarKontak.querySelectorAll(".contact-item");
}

const headerChat = document.getElementById("chatHeader");
const daftarPesan = document.getElementById("messageContainer");
let kontakAktif = null;
const formulirPesan = document.getElementById("messageForm");
const inputPesan = document.getElementById("messageInput");
const inputGambar = document.getElementById("imageInput");
const tombolUploadGambar = document.getElementById("uploadImageButton");

// ===== Fungsi Upload Gambar =====
tombolUploadGambar.addEventListener("click", function () {
    if (!kontakAktif) {
        alert("Silakan pilih kontak terlebih dahulu!");
        return;
    }

    inputGambar.click();
});

// Mengirim gambar ke backend
inputGambar.addEventListener("change", async function () {
    const file = inputGambar.files[0];

    if (!file) return;

    if (!["image/jpeg", "image/png", "image/gif"].includes(file.type)) {
        alert("Format gambar harus JPG, PNG, atau GIF!");
        inputGambar.value = "";
        return;
    }

    if (file.size > 1024 * 1024) {
        alert("Ukuran gambar maksimal 1 MB!");
        inputGambar.value = "";
        return;
    }

    try {
        // Upload gambar ke backend
        const formData = new FormData();
        formData.append("image", file);

        const token = localStorage.getItem("token");

        const uploadResponse = await fetch(
            `${API_BASE_URL}/api/chat/image`,
            {
                method: "POST",
                headers: {
                    Authorization: `Bearer ${token}`
                },
                body: formData
            }
        );

        const uploadResult = await uploadResponse.json();

        if (!uploadResponse.ok) {
            throw new Error(uploadResult.message || "Gagal mengunggah gambar");
        }

        const imageUrl = uploadResult.data.image;

        // Simpan pesan gambar ke database
        await apiRequest("/api/chat/send", {
            method: "POST",
            body: JSON.stringify({
                receiver_id: kontakAktif,
                message: "",
                image: imageUrl
            })
        });

        // Tampilkan ulang percakapan
        await tampilkanPesan(kontakAktif);

        alert("Gambar berhasil dikirim!");

    } catch (error) {
        console.error(error);
        alert("Gagal mengirim gambar: " + error.message);
    }

    inputGambar.value = "";
});

const inputPencarian = document.getElementById("searchContact");

// Elemen Tambah Kontak
const tombolTambahKontak = document.getElementById("addContactButton");
const modalKontak = document.getElementById("contactModal");
const formulirKontak = document.getElementById("contactForm");
const tombolBatalKontak = document.getElementById("cancelContact");
const inputNamaKontak = document.getElementById("contactName");
const inputNomorKontak = document.getElementById("contactPhone");

const API_BASE_URL = "http://127.0.0.1/Chat-App-PHP-HTML-Javascript/backend";
const token = localStorage.getItem("token");

let dataKontak = [];
let kontakDihapus = [];

async function apiRequest(endpoint, options = {}) {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
        ...options,
        headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${token}`,
            ...options.headers
        }
    });

    const result = await response.json();

    if (!response.ok) {
        throw new Error(result.message || "Permintaan ke server gagal.");
    }

    return result;
}

// =================================
// 2. DATA CONTOH PERCAKAPAN
// =================================

const dataPercakapan = {
    "Arsha": [
        {
            pengirim: "them",
            pesan: "Hai, apa kabar?",
            waktu: "10:25"
        },
        {
            pengirim: "me",
            pesan: "Baik! Kamu gimana?",
            waktu: "10:27"
        },
        {
            pengirim: "them",
            pesan: "Aku juga baik nih.",
            waktu: "10:30"
        }
    ],

    "Najwa": [
        {
            pengirim: "them",
            pesan: "Jangan lupa tugasnya ya!",
            waktu: "09:40"
        },
        {
            pengirim: "me",
            pesan: "Siap, sudah aku kerjakan.",
            waktu: "09:45"
        }
    ],

    "Tika": [
        {
            pengirim: "them",
            pesan: "Bisa minta file tugas kemarin?",
            waktu: "Kemarin"
        },
        {
            pengirim: "me",
            pesan: "Bisa, nanti aku kirim.",
            waktu: "Kemarin"
        },
        {
            pengirim: "them",
            pesan: "Oke, Terima kasih.",
            waktu: "Kemarin"
        }
    ],

    "Sela": [
        {
            pengirim: "them",
            pesan: "Sampai ketemu besok!",
            waktu: "Kemarin"
        }
    ]
};

// Mengambil riwayat percakapan dari localStorage
const dataTersimpan = localStorage.getItem("chatlyPercakapan");

if (dataTersimpan) {
    Object.assign(dataPercakapan, JSON.parse(dataTersimpan));
}

function updatePreviewKontak(nama) {
    const kontakTerpilih = Array.from(ambilDaftarKontak()).find(item =>
        item.querySelector("h3").textContent.trim() === nama
    );

    if (!kontakTerpilih) return;

    const pesan = dataPercakapan[nama] || [];
    const previewPesan = kontakTerpilih.querySelector(".contact-info p");

    previewPesan.textContent = pesan.length > 0
        ? pesan[pesan.length - 1].pesan
        : "Belum ada pesan";
}

// Membuat elemen kontak baru

function buatKontak(nama, nomor, contactUserId, contactId) {
    const kontakBaru = document.createElement("div");
    kontakBaru.classList.add("contact-item");

    kontakBaru.dataset.contactId = contactId;
    kontakBaru.dataset.userId = contactUserId;

    const inisial = nama.charAt(0).toUpperCase();

    kontakBaru.innerHTML = `
        <div class="contact-avatar avatar-blue">
            ${inisial}
        </div>

        <div class="contact-info">
            <div class="contact-top">
                <h3></h3>
                <span class="contact-time">Baru</span>
            </div>
            <p>Belum ada pesan</p>
            <small></small>
        </div>

        <button class="edit-contact" type="button">Edit</button>
        <button class="delete-contact" type="button">Hapus</button>
    `;

    kontakBaru.querySelector("h3").textContent = nama;
    kontakBaru.querySelector("small").textContent = nomor;

    daftarKontak.appendChild(kontakBaru);

    return kontakBaru;
}

async function muatKontakDariAPI() {
    try {
        const result = await apiRequest("/api/contacts");

        dataKontak = result.data || [];

        // Hapus kontak contoh dari HTML
        daftarKontak.innerHTML = "";

        dataKontak.forEach(item => {
            const kontakBaru = buatKontak(
                item.contact_name,
                item.phone,
                item.contact_user_id,
                item.id
            );
        
            // Menampilkan pesan terakhir dari backend
            const previewPesan = kontakBaru.querySelector(".contact-info p");
        
            if (item.last_message) {
                previewPesan.textContent = item.last_message;
            } else if (item.last_message_image) {
                previewPesan.textContent = "📷 Gambar";
            } else {
                previewPesan.textContent = "Belum ada pesan";
            }
        
            // Menampilkan waktu pesan terakhir
            const waktuTerakhir = kontakBaru.querySelector(".contact-time");
        
            if (item.last_message_at) {
                waktuTerakhir.textContent = new Date(
                    item.last_message_at
                ).toLocaleTimeString("id-ID", {
                    hour: "2-digit",
                    minute: "2-digit"
                });
            }
        
            kontakBaru.addEventListener("click", function () {
                pilihKontak(kontakBaru);
            });
        });

    } catch (error) {
        console.error(error);
        alert("Gagal mengambil daftar kontak: " + error.message);
    }
}

// Menyimpan riwayat percakapan
function simpanPercakapan() {
    localStorage.setItem(
        "chatlyPercakapan",
        JSON.stringify(dataPercakapan)
    );
}

// =================================
// 3. MENAMPILKAN RIWAYAT PESAN
// =================================
async function tampilkanPesan(contactUserId) {
    daftarPesan.innerHTML = "Memuat pesan...";

    try {
        const result = await apiRequest(
            `/api/chat/messages?user_id=${encodeURIComponent(contactUserId)}`
        );

        const pesan = result.data || [];

        daftarPesan.innerHTML = "";

        if (pesan.length === 0) {
            daftarPesan.textContent = "Belum ada pesan.";
            return;
        }

        const currentUser = JSON.parse(
            localStorage.getItem("currentUser")
        );

        pesan.forEach(item => {
            const bubble = document.createElement("div");

            const pengirim = item.user_id === currentUser.id
                ? "me"
                : "them";

            bubble.classList.add("message-bubble", pengirim);

            // Menampilkan pesan teks
            if (item.message) {
                const isiPesan = document.createElement("p");
                isiPesan.textContent = item.message;
                bubble.appendChild(isiPesan);
            }

            // Menampilkan gambar
            if (item.image) {
                const gambar = document.createElement("img");

                gambar.src = `${API_BASE_URL}${item.image}`;
                gambar.alt = "Gambar pesan";
                gambar.loading = "lazy";
                gambar.style.maxWidth = "200px";
                gambar.style.maxHeight = "200px";
                gambar.style.borderRadius = "10px";
                gambar.style.display = "block";

                bubble.appendChild(gambar);
            }

            const waktuPesan = document.createElement("span");

            waktuPesan.textContent = new Date(
                item.created_at
            ).toLocaleTimeString("id-ID", {
                hour: "2-digit",
                minute: "2-digit"
            });

            bubble.appendChild(waktuPesan);
            daftarPesan.appendChild(bubble);
        });

        daftarPesan.scrollTop = daftarPesan.scrollHeight;

    } catch (error) {
        console.error(error);
        daftarPesan.textContent = "Gagal memuat pesan.";
    }
}

// =================================
// 4. MEMILIH KONTAK
// =================================
function pilihKontak(kontak) {
    const nama = kontak.querySelector("h3").textContent;

    // Mengambil ID akun tujuan dari data kontak
    const contactUserId = kontak.dataset.userId;

    if (!contactUserId) {
        alert("ID pengguna kontak tidak ditemukan.");
        return;
    }

    kontakAktif = contactUserId;

    const avatar = kontak.querySelector(".contact-avatar");
    const inisial = avatar.textContent.trim();
    const warnaAvatar = avatar.className;

    ambilDaftarKontak().forEach(item => {
        item.classList.remove("active");
    });

    kontak.classList.add("active");

    headerChat.innerHTML = `
        <div class="selected-contact">
            <div class="${warnaAvatar}">
                ${inisial}
            </div>

            <div class="selected-info">
                <h3></h3>
                <p>Chat tersedia</p>
            </div>
        </div>
    `;

    headerChat.querySelector("h3").textContent = nama;

    // Mengambil riwayat pesan berdasarkan ID pengguna
    tampilkanPesan(contactUserId);
}

// =================================
// 5. EVENT KLIK KONTAK
// =================================

ambilDaftarKontak().forEach(kontak => {

    kontak.addEventListener("click", function() {
        pilihKontak(kontak);
    });

});


// =================================
// 6. FUNGSI KIRIM PESAN
// =================================
formulirPesan.addEventListener("submit", async function(event) {
    event.preventDefault();

    const isiPesan = inputPesan.value.trim();

    if (!kontakAktif) {
        alert("Silakan pilih kontak terlebih dahulu!");
        return;
    }

    if (isiPesan === "") {
        return;
    }

    try {
        // Mengirim pesan ke database melalui API
        await apiRequest("/api/chat/send", {
            method: "POST",
            body: JSON.stringify({
                receiver_id: kontakAktif,
                message: isiPesan
            })
        });

        // Mengambil ulang riwayat pesan dari database
        await tampilkanPesan(kontakAktif);

        // Memperbarui preview pesan terakhir
        const kontakTerpilih = Array.from(ambilDaftarKontak()).find(item => {
            return item.dataset.userId === kontakAktif;
        });

        if (kontakTerpilih) {
            const previewPesan = kontakTerpilih.querySelector(".contact-info p");
            const waktuTerakhir = kontakTerpilih.querySelector(".contact-time");

            if (previewPesan) {
                previewPesan.textContent = isiPesan;
            }

            if (waktuTerakhir) {
                waktuTerakhir.textContent = new Date().toLocaleTimeString(
                    "id-ID",
                    { hour: "2-digit", minute: "2-digit" }
                );
            }
        }

        inputPesan.value = "";
        daftarPesan.scrollTop = daftarPesan.scrollHeight;
        inputPesan.focus();

    } catch (error) {
        console.error(error);
        alert("Pesan gagal dikirim: " + error.message);
    }
});


// =================================
// 7. FUNGSI PENCARIAN KONTAK
// =================================

inputPencarian.addEventListener("input", function() {

    // Mengambil kata yang diketik pengguna
    const kataKunci = inputPencarian.value.toLowerCase();
    

    // Memeriksa setiap kontak
    ambilDaftarKontak().forEach(kontak => {

        // Mengambil nama kontak
        const nama = kontak.querySelector("h3").textContent.toLowerCase();

        // Memeriksa apakah nama cocok dengan pencarian
        if (nama.includes(kataKunci)) {

            kontak.style.display = "flex";

        } else {

            kontak.style.display = "none";

        }

    });

});

// Memuat kontak tambahan dari localStorage
dataKontak.forEach(item => {
    const kontakBaru = buatKontak(item.nama, item.nomor);

    kontakBaru.addEventListener("click", function() {
        pilihKontak(kontakBaru);
    });
});

// Menyembunyikan kontak yang sudah dihapus
ambilDaftarKontak().forEach(kontak => {
    const nama = kontak.querySelector("h3").textContent.trim();

    if (kontakDihapus.includes(nama)) {
        kontak.remove();
    }
});

// Memperbarui preview semua kontak saat halaman dibuka
ambilDaftarKontak().forEach(kontak => {
    const nama = kontak.querySelector("h3").textContent.trim();
    updatePreviewKontak(nama);
});

// Membuka modal tambah kontak
tombolTambahKontak.addEventListener("click", function() {
    modalKontak.style.display = "flex";
});

// Menutup modal melalui tombol Batal
tombolBatalKontak.addEventListener("click", function() {
    modalKontak.style.display = "none";
    formulirKontak.reset();
});

// Menyimpan kontak baru

formulirKontak.addEventListener("submit", async function(event) {
    event.preventDefault();

    const nama = inputNamaKontak.value.trim();
    const nomor = inputNomorKontak.value.trim();

    // Validasi nama dan nomor
    if (nama === "" || nomor === "") {
        alert("Nama dan nomor telepon wajib diisi!");
        return;
    }

    if (/\d/.test(nama)) {
        alert("Nama kontak tidak boleh mengandung angka!");
        return;
    }

    if (!/^\+?[0-9]{10,15}$/.test(nomor)) {
        alert("Nomor telepon harus terdiri dari 10-15 angka!");
        return;
    }

    try {
        // Menyimpan kontak ke database
        await apiRequest("/api/contacts", {
            method: "POST",
            body: JSON.stringify({
                contact_name: nama,
                phone: nomor
            })
        });

        // Memuat ulang daftar kontak dari database
        await muatKontakDariAPI();

        modalKontak.style.display = "none";
        formulirKontak.reset();

        alert("Kontak berhasil ditambahkan!");

    } catch (error) {
        console.error(error);
        alert("Gagal menambahkan kontak: " + error.message);
    }
});

daftarKontak.addEventListener("click", async function(event) {
    const tombolEdit = event.target.closest(".edit-contact");
    const tombolHapus = event.target.closest(".delete-contact");

    // =================================
    // EDIT KONTAK
    // =================================
    if (tombolEdit) {
        const kontak = tombolEdit.closest(".contact-item");
        const contactId = kontak.dataset.contactId;
        const namaLama = kontak.querySelector("h3").textContent.trim();
        const namaBaru = prompt(
            "Masukkan nama kontak baru:",
            namaLama
        );

        if (namaBaru === null || namaBaru.trim() === "") {
            return;
        }

        if (/\d/.test(namaBaru.trim())) {
            alert("Nama kontak tidak boleh mengandung angka!");
            return;
        }

        try {
            await apiRequest("/api/contacts", {
                method: "PUT",
                body: JSON.stringify({
                    contact_id: contactId,
                    contact_name: namaBaru.trim()
                })
            });

            await muatKontakDariAPI();

            alert("Kontak berhasil diperbarui!");

        } catch (error) {
            console.error(error);
            alert("Gagal mengubah kontak: " + error.message);
        }

        return;
    }

    // =================================
    // HAPUS KONTAK
    // =================================
    if (tombolHapus) {
        const kontak = tombolHapus.closest(".contact-item");
        const contactId = kontak.dataset.contactId;
        const nama = kontak.querySelector("h3").textContent.trim();

        const konfirmasi = confirm(
            `Apakah kamu yakin ingin menghapus kontak ${nama}?`
        );

        if (!konfirmasi) {
            return;
        }

        try {
            await apiRequest("/api/contacts", {
                method: "DELETE",
                body: JSON.stringify({
                    contact_id: contactId
                })
            });

            if (kontak.dataset.userId === kontakAktif) {
                kontakAktif = null;
                headerChat.innerHTML = "";
                daftarPesan.innerHTML = "";
            }

            await muatKontakDariAPI();

            alert("Kontak berhasil dihapus!");

        } catch (error) {
            console.error(error);
            alert("Gagal menghapus kontak: " + error.message);
        }
    }
});

// Memuat kontak dari database ketika halaman dibuka
muatKontakDariAPI();