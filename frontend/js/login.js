const API_BASE_URL = "http://127.0.0.1/Chat-App-PHP-HTML-Javascript/backend";

const loginForm = document.getElementById("loginForm");

loginForm.addEventListener("submit", async function (event) {
    event.preventDefault();

    const phone = document.getElementById("loginPhone").value.trim();
    const password = document.getElementById("loginPassword").value;

    const submitButton = loginForm.querySelector(
        'button[type="submit"]'
    );

    submitButton.disabled = true;
    submitButton.textContent = "Memproses...";

    try {
        const response = await fetch(`${API_BASE_URL}/api/login`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                phone: phone,
                password: password
            })
        });

        const result = await response.json();

        if (!response.ok) {
            throw new Error(
                result.message || "Login gagal."
            );
        }

        const user = result.data;

        if (!user || !user.token) {
            throw new Error("Token login tidak ditemukan.");
        }

        // Menyimpan token dan data pengguna
        localStorage.setItem("token", user.token);

        localStorage.setItem(
            "currentUser",
            JSON.stringify({
                id: user.id,
                name: user.name,
                phone: user.phone,
                profile_picture: user.profile_picture
            })
        );

        alert("Login berhasil! Selamat datang di Chatly.");

        // Masuk ke halaman utama
        window.location.href = "index.html";

    } catch (error) {
        console.error("Login error:", error);
        alert(error.message || "Terjadi kesalahan saat login.");
    } finally {
        submitButton.disabled = false;
        submitButton.textContent = "Masuk";
    }
});