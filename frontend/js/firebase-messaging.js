import { initializeApp } from "https://www.gstatic.com/firebasejs/10.13.2/firebase-app.js";

import {
    getMessaging,
    getToken,
    onMessage
} from "https://www.gstatic.com/firebasejs/10.13.2/firebase-messaging.js";

// Konfigurasi Firebase
const firebaseConfig = {
    apiKey: "AIzaSyAjT4F36NJMoykZid_UjA4-D-riMJCN2ps",
    authDomain: "chatly-pbp.firebaseapp.com",
    projectId: "chatly-pbp",
    storageBucket: "chatly-pbp.firebasestorage.app",
    messagingSenderId: "1057758504564",
    appId: "1:1057758504564:web:adc5571f1cb598ed4c5321"
};

// Inisialisasi Firebase
const app = initializeApp(firebaseConfig);

// Inisialisasi Firebase Messaging
const messaging = getMessaging(app);

// Mengaktifkan notifikasi dan mendapatkan token
export async function aktifkanNotifikasi() {
    try {
        const permission = await Notification.requestPermission();

        if (permission !== "granted") {
            throw new Error("Izin notifikasi tidak diberikan.");
        }

        const registration = await navigator.serviceWorker.ready;

        const token = await getToken(messaging, {
            vapidKey: "BBE1yBHYbAd_dolK_a9bCwTMNC_KsdWT803XoHkofK3lORs6eS0iywKJkCBPbz6ZcNyyQeINt4r5561xGP_oRi0",
            serviceWorkerRegistration: registration
        });

        if (!token) {
            throw new Error("FCM Token tidak berhasil diperoleh.");
        }

        console.log("FCM Token:", token);

        return token;

    } catch (error) {
        console.error("Gagal mengaktifkan notifikasi:", error);
        throw error;
    }
}

// Menerima notifikasi ketika aplikasi sedang terbuka
onMessage(messaging, (payload) => {
    console.log("Pesan Firebase diterima:", payload);

    const title = payload.notification?.title || "Pesan Chatly";
    const options = {
        body: payload.notification?.body || "Kamu menerima pesan baru."
    };

    if (Notification.permission === "granted") {
        new Notification(title, options);
    }
});