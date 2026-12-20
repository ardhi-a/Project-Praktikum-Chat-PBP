// Firebase SDK untuk Service Worker
importScripts(
    "https://www.gstatic.com/firebasejs/10.13.2/firebase-app-compat.js"
);

importScripts(
    "https://www.gstatic.com/firebasejs/10.13.2/firebase-messaging-compat.js"
);

// Konfigurasi Firebase
firebase.initializeApp({
    apiKey: "AIzaSyAjT4F36NJMoykZid_UjA4-D-riMJCN2ps",
    authDomain: "chatly-pbp.firebaseapp.com",
    projectId: "chatly-pbp",
    storageBucket: "chatly-pbp.firebasestorage.app",
    messagingSenderId: "1057758504564",
    appId: "1:1057758504564:web:adc5571f1cb598ed4c5321"
});

// Inisialisasi Firebase Messaging
const messaging = firebase.messaging();

// Menerima notifikasi ketika aplikasi berada di background
messaging.onBackgroundMessage(async (payload) => {
    console.log(
        "Notifikasi background diterima:",
        payload
    );

    const notificationTitle =
        payload.notification?.title || "Pesan baru di Chatly";

    const notificationOptions = {
        body: payload.notification?.body || "Kamu menerima pesan baru.",
        icon: "./assets/icons/chatly-icon-192.png"
    };

    await self.registration.showNotification(
        notificationTitle,
        notificationOptions
    );
});

const CACHE_NAME = "chatly-pwa-v3";

const APP_SHELL = [
    "./index.html",
    "./login.html",
    "./register.html",
    "./css/style.css",
    "./js/script.js",
    "./js/login.js",
    "./js/register.js",
    "./manifest.json",
    "./assets/icons/chatly-icon-192.png",
    "./assets/icons/chatly-icon-512.png"
];

// Menyimpan file aplikasi ke cache
self.addEventListener("install", (event) => {
    event.waitUntil(
        caches.open(CACHE_NAME)
            .then((cache) => cache.addAll(APP_SHELL))
            .then(() => self.skipWaiting())
    );
});

// Menghapus cache versi lama
self.addEventListener("activate", (event) => {
    event.waitUntil(
        caches.keys()
            .then((cacheNames) => {
                return Promise.all(
                    cacheNames
                        .filter((name) =>
                            name.startsWith("chatly-pwa-") &&
                            name !== CACHE_NAME
                        )
                        .map((name) => caches.delete(name))
                );
            })
            .then(() => self.clients.claim())
    );
});

// Mengambil file dari jaringan terlebih dahulu
self.addEventListener("fetch", (event) => {
    const request = event.request;
    const url = new URL(request.url);

    if (
        request.method !== "GET" ||
        url.origin !== self.location.origin ||
        url.pathname.includes("/backend/")
    ) {
        return;
    }

    // Menangani permintaan halaman
    if (request.mode === "navigate") {
        event.respondWith(
            fetch(request)
                .then((response) => {
                    const copy = response.clone();

                    caches.open(CACHE_NAME)
                        .then((cache) => cache.put(request, copy));

                    return response;
                })
                .catch(async () => {
                    return await caches.match(request) ||
                        await caches.match("./index.html");
                })
        );

        return;
    }

    // Menangani file statis
    if (["script", "style", "image", "font", "manifest"].includes(request.destination)) {
        event.respondWith(
            fetch(request)
                .then((response) => {
                    if (response.ok) {
                        const copy = response.clone();

                        caches.open(CACHE_NAME)
                            .then((cache) => cache.put(request, copy));
                    }

                    return response;
                })
                .catch(async () => {
                    return await caches.match(request) ||
                        Response.error();
                })
        );
    }
});