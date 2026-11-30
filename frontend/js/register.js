const API_BASE_URL = "http://127.0.0.1/Chat-App-PHP-HTML-Javascript/backend";

const registerForm = document.getElementById("registerForm");

registerForm.addEventListener("submit", async function (event) {
    event.preventDefault();

    const name = document.getElementById("registerName").value.trim();
    const phone = document.getElementById("registerPhone").value.trim();
    const password = document.getElementById("registerPassword").value;
    const confirmPassword = document.getElementById("confirmPassword").value;
    const pictureInput = document.getElementById("registerPicture");
    const picture = pictureInput.files[0];

    // Validasi nama
    if (/\d/.test(name)) {
        alert("Nama tidak boleh mengandung angka.");
        return;
    }

    // Validasi nomor telepon
    if (!/^\+?[0-9]{10,15}$/.test(phone)) {
        alert("Nomor telepon harus terdiri dari 10-15 digit.");
        return;
    }

    // Validasi password
    if (password.length < 8) {
        alert("Password minimal 8 karakter.");
        return;
    }

    if (password !== confirmPassword) {
        alert("Konfirmasi password tidak cocok.");
        return;
    }

    // Validasi foto profil
    if (!picture) {
        alert("Silakan pilih foto profil.");
        return;
    }

    const allowedTypes = ["image/jpeg", "image/png", "image/gif"];

    if (!allowedTypes.includes(picture.type)) {
        alert("Foto profil harus berformat JPG, PNG, atau GIF.");
        return;
    }

    if (picture.size > 1024 * 1024) {
        alert("Ukuran foto maksimal 1 MB.");
        return;
    }

    const submitButton = registerForm.querySelector(
        'button[type="submit"]'
    );

    submitButton.disabled = true;
    submitButton.textContent = "Memproses...";

    try {
        // 1. Upload foto profil
        const formData = new FormData();
        formData.append("image", picture);

        const uploadResponse = await fetch(
            `${API_BASE_URL}/api/chat/image`,
            {
                method: "POST",
                body: formData
            }
        );

        const uploadResult = await uploadResponse.json();

        if (!uploadResponse.ok) {
            throw new Error(
                uploadResult.message || "Gagal mengunggah foto profil."
            );
        }

        const uploadedPath = uploadResult.data.image;

        if (!uploadedPath) {
            throw new Error("URL foto profil tidak ditemukan.");
        }

        const profilePicture = new URL(
            uploadedPath.replace(/^\/+/, ""),
            API_BASE_URL + "/"
        ).href;

        // 2. Kirim data registrasi
        const registerResponse = await fetch(
            `${API_BASE_URL}/api/users`,
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    name: name,
                    phone: phone,
                    password: password,
                    profile_picture: profilePicture
                })
            }
        );

        const registerResult = await registerResponse.json();

        if (!registerResponse.ok) {
            throw new Error(
                registerResult.message || "Registrasi gagal."
            );
        }

        alert("Registrasi berhasil! Silakan login.");

        window.location.href = "login.html";

    } catch (error) {
        console.error("Registration error:", error);
        alert(error.message || "Terjadi kesalahan saat registrasi.");
    } finally {
        submitButton.disabled = false;
        submitButton.textContent = "Daftar";
    }
});