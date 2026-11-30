<?php

declare(strict_types=1);

namespace Controllers;

use Lib\DB;
use function Lib\responseJson;

class ChatController {

    public static function sendMessage(): void
    {
        // Memeriksa token pengguna yang sedang login
        $payload = \Lib\JWTAuth::authenticate();
        $senderId = $payload['sub'] ?? null;

        if (!is_string($senderId) || $senderId === '') {
            responseJson(
                message: 'Invalid user identity',
                statusCode: 401
            );
            return;
        }

        // Membaca data pesan
        $input = file_get_contents('php://input');
        $data = json_decode($input ?: '', true);

        if (!is_array($data)) {
            responseJson(
                message: 'Invalid request body',
                statusCode: 400
            );
            return;
        }

        $receiverId = $data['receiver_id'] ?? null;
        $message = $data['message'] ?? null;

        if (
            !is_string($receiverId) ||
            $receiverId === '' ||
            !is_string($message) ||
            trim($message) === ''
        ) {
            responseJson(
                message: 'Receiver and message are required',
                statusCode: 422
            );
            return;
        }

        if ($senderId === $receiverId) {
            responseJson(
                message: 'You cannot send a message to yourself',
                statusCode: 422
            );
            return;
        }

        try {
            $db = DB::getInstance();

            // Memastikan penerima terdaftar
            $checkUser = $db->prepare(
                'SELECT id FROM users WHERE id = :id LIMIT 1'
            );

            $checkUser->execute([':id' => $receiverId]);

            if (!$checkUser->fetch(\PDO::FETCH_ASSOC)) {
                responseJson(
                    message: 'Receiver not found',
                    statusCode: 404
                );
                return;
            }

            // Menyimpan pesan
            $statement = $db->prepare(
                'INSERT INTO chats (user_id, user_id2, message)
                 VALUES (:sender, :receiver, :message)'
            );

            $statement->execute([
                ':sender' => $senderId,
                ':receiver' => $receiverId,
                ':message' => trim($message),
            ]);

            responseJson(
                data: [
                    'id' => (int) $db->lastInsertId(),
                    'user_id' => $senderId,
                    'user_id2' => $receiverId,
                    'message' => trim($message),
                ],
                message: 'Message sent successfully',
                statusCode: 201
            );
        } catch (\PDOException $e) {
            responseJson(
                message: 'Failed to send message',
                statusCode: 500
            );
        }
    }


    public static function getMessages(): void
    {
        // Memeriksa token pengguna
        $payload = \Lib\JWTAuth::authenticate();
        $userId = $payload['sub'] ?? null;

        if (!is_string($userId) || $userId === '') {
            responseJson(
                message: 'Invalid user identity',
                statusCode: 401
            );
            return;
        }

        // Mengambil ID pengguna yang diajak mengobrol
        $receiverId = $_GET['user_id'] ?? null;

        if (!is_string($receiverId) || $receiverId === '') {
            responseJson(
                message: 'User ID is required',
                statusCode: 422
            );
            return;
        }

        try {
            $db = DB::getInstance();

            $statement = $db->prepare(
                'SELECT id, user_id, user_id2, message, image, file,
                        created_at, updated_at
                 FROM chats
                 WHERE deleted_at IS NULL
                   AND (
                       (user_id = :sender AND user_id2 = :receiver)
                       OR
                       (user_id = :receiver2 AND user_id2 = :sender2)
                   )
                 ORDER BY created_at ASC, id ASC'
            );

            $statement->execute([
                ':sender' => $userId,
                ':receiver' => $receiverId,
                ':receiver2' => $userId,
                ':sender2' => $receiverId,
            ]);

            $messages = $statement->fetchAll(\PDO::FETCH_ASSOC);

            responseJson(
                data: $messages,
                message: 'Messages retrieved successfully',
                statusCode: 200
            );
        } catch (\PDOException $e) {
            responseJson(
                message: 'Failed to retrieve messages',
                statusCode: 500
            );
        }
    }


    public static function uploadImage(): void
    {
        // Memastikan file gambar dikirim
        if (!isset($_FILES['image'])) {
            responseJson(
                data: [],
                message: 'No image file provided',
                statusCode: 400
            );
            return;
        }

        $file = $_FILES['image'];

        // Memeriksa error upload
        if ($file['error'] !== UPLOAD_ERR_OK) {
            responseJson(
                data: [],
                message: 'Image upload failed',
                statusCode: 400
            );
            return;
        }

        // Memeriksa jenis file gambar
        $allowedTypes = [
            'image/jpeg',
            'image/png',
            'image/gif'
        ];

        $fileInfo = new \finfo(FILEINFO_MIME_TYPE);
        $mimeType = $fileInfo->file($file['tmp_name']);

        if (!in_array($mimeType, $allowedTypes, true)) {
            responseJson(
                data: [],
                message: 'Invalid image format',
                statusCode: 400
            );
            return;
        }

        // Membuat folder penyimpanan
        $storagePath = dirname(__DIR__) . '/storage/';

        if (!is_dir($storagePath)) {
            mkdir($storagePath, 0775, true);
        }

        // Membuat nama file unik
        $extension = match ($mimeType) {
            'image/jpeg' => 'jpg',
            'image/png' => 'png',
            'image/gif' => 'gif'
        };

        $fileName = bin2hex(random_bytes(16)) . '.' . $extension;

        // Memindahkan gambar ke folder storage
        if (!move_uploaded_file(
            $file['tmp_name'],
            $storagePath . $fileName
        )) {
            responseJson(
                data: [],
                message: 'Failed to save image',
                statusCode: 500
            );
            return;
        }

        // Mengembalikan lokasi gambar
        $imageUrl = '/storage/' . $fileName;

        responseJson(
            data: ['image' => $imageUrl],
            message: 'Image uploaded successfully',
            statusCode: 200
        );
    }
}
