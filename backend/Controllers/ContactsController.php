<?php

declare(strict_types=1);

namespace Controllers;

use Lib\DB;
use function Lib\responseJson;

class ContactsController
{
    private static function getUserId(): ?string
    {
        $payload = \Lib\JWTAuth::authenticate();
        $userId = $payload['sub'] ?? null;

        return is_string($userId) && $userId !== ''
            ? $userId
            : null;
    }

    private static function getInput(): ?array
    {
        $input = file_get_contents('php://input');
        $data = json_decode($input ?: '', true);

        return is_array($data) ? $data : null;
    }

    // GET: Mengambil daftar kontak pengguna
    public static function index(): void
    {
        $userId = self::getUserId();

        if (!$userId) {
            responseJson(message: 'Invalid user identity', statusCode: 401);
            return;
        }

        try {
            $db = DB::getInstance();

            $statement = $db->prepare(
                'SELECT c.id, c.contact_user_id, c.contact_name,
                        u.phone, u.profile_picture, c.created_at
                 FROM contacts c
                 INNER JOIN users u ON u.id = c.contact_user_id
                 WHERE c.user_id = :user_id
                 ORDER BY c.created_at DESC'
            );

            $statement->execute([':user_id' => $userId]);

            responseJson(
                data: $statement->fetchAll(\PDO::FETCH_ASSOC),
                message: 'Contacts retrieved successfully',
                statusCode: 200
            );
        } catch (\PDOException $e) {
            responseJson(message: 'Failed to retrieve contacts', statusCode: 500);
        }
    }

    // POST: Menambahkan kontak berdasarkan nomor telepon
    public static function store(): void
    {
        $userId = self::getUserId();

        if (!$userId) {
            responseJson(message: 'Invalid user identity', statusCode: 401);
            return;
        }

        $data = self::getInput();

        if (!$data) {
            responseJson(message: 'Invalid request body', statusCode: 400);
            return;
        }

        $phone = trim($data['phone'] ?? '');
        $contactName = trim($data['contact_name'] ?? '');

        if ($phone === '' || $contactName === '') {
            responseJson(
                message: 'Phone and contact name are required',
                statusCode: 422
            );
            return;
        }
        
        // Memastikan nomor telepon hanya berisi angka
        if (!preg_match('/^[0-9]+$/', $phone)) {
            responseJson(
                message: 'Phone number must contain only numbers',
                statusCode: 422
            );
            return;
        }
        
        // Memastikan nama kontak tidak mengandung angka
        if (preg_match('/[0-9]/', $contactName)) {
            responseJson(
                message: 'Contact name must not contain numbers',
                statusCode: 422
            );
            return;
        }

        try {
            $db = DB::getInstance();

            $findUser = $db->prepare(
                'SELECT id FROM users WHERE phone = :phone LIMIT 1'
            );
            $findUser->execute([':phone' => $phone]);

            $contact = $findUser->fetch(\PDO::FETCH_ASSOC);

            if (!$contact) {
                responseJson(message: 'User not found', statusCode: 404);
                return;
            }

            $contactUserId = $contact['id'];

            if ($contactUserId === $userId) {
                responseJson(
                    message: 'You cannot add yourself as a contact',
                    statusCode: 422
                );
                return;
            }

            $insert = $db->prepare(
                'INSERT INTO contacts
                    (user_id, contact_user_id, contact_name)
                 VALUES
                    (:user_id, :contact_user_id, :contact_name)'
            );

            $insert->execute([
                ':user_id' => $userId,
                ':contact_user_id' => $contactUserId,
                ':contact_name' => $contactName,
            ]);

            responseJson(
                data: [
                    'id' => (int) $db->lastInsertId(),
                    'contact_user_id' => $contactUserId,
                    'contact_name' => $contactName,
                    'phone' => $phone,
                ],
                message: 'Contact added successfully',
                statusCode: 201
            );
        } catch (\PDOException $e) {
            if ($e->getCode() === '23000') {
                responseJson(
                    message: 'Contact already exists',
                    statusCode: 409
                );
                return;
            }

            responseJson(message: 'Failed to add contact', statusCode: 500);
        }
    }
    
    // PUT: Mengubah nama dan nomor telepon kontak
    public static function update(): void
    {
        $userId = self::getUserId();

        if (!$userId) {
            responseJson(message: 'Invalid user identity', statusCode: 401);
            return;
        }

        $data = self::getInput();

        if (!$data) {
            responseJson(message: 'Invalid request body', statusCode: 400);
            return;
        }

        $contactId = $data['contact_id'] ?? null;
        $contactName = trim($data['contact_name'] ?? '');
        $phone = isset($data['phone']) ? trim($data['phone']) : null;

        if (
            filter_var($contactId, FILTER_VALIDATE_INT) === false ||
            (int) $contactId <= 0 ||
            $contactName === ''
        ) {
            responseJson(
                message: 'Valid contact ID and contact name are required',
                statusCode: 422
            );
            return;
        }

        // Memastikan nama kontak tidak mengandung angka
        if (preg_match('/[0-9]/', $contactName)) {
            responseJson(
                message: 'Contact name must not contain numbers',
                statusCode: 422
            );
            return;
        }

        // Memvalidasi nomor telepon jika pengguna ingin mengubahnya
        if ($phone !== null) {
            if ($phone === '' || !preg_match('/^[0-9]+$/', $phone)) {
                responseJson(
                    message: 'Phone number must contain only numbers',
                    statusCode: 422
                );
                return;
            }
        }

        try {
            $db = DB::getInstance();

            // Memastikan kontak dimiliki oleh pengguna yang sedang login
            $checkContact = $db->prepare(
                'SELECT contact_user_id
                FROM contacts
                WHERE id = :id AND user_id = :user_id'
            );

            $checkContact->execute([
                ':id' => (int) $contactId,
                ':user_id' => $userId,
            ]);

            $existingContact = $checkContact->fetch(\PDO::FETCH_ASSOC);

            if (!$existingContact) {
                responseJson(message: 'Contact not found', statusCode: 404);
                return;
            }

            // Jika nomor telepon diberikan, cari pengguna berdasarkan nomor tersebut
            $contactUserId = $existingContact['contact_user_id'];

            if ($phone !== null) {
                $findUser = $db->prepare(
                    'SELECT id FROM users WHERE phone = :phone LIMIT 1'
                );

                $findUser->execute([':phone' => $phone]);

                $contact = $findUser->fetch(\PDO::FETCH_ASSOC);

                if (!$contact) {
                    responseJson(message: 'User not found', statusCode: 404);
                    return;
                }

                $contactUserId = $contact['id'];

                if ($contactUserId === $userId) {
                    responseJson(
                        message: 'You cannot add yourself as a contact',
                        statusCode: 422
                    );
                    return;
                }
            }

            // Memperbarui nama dan relasi kontak
            $statement = $db->prepare(
                'UPDATE contacts
                SET contact_user_id = :contact_user_id,
                    contact_name = :contact_name
                WHERE id = :id AND user_id = :user_id'
            );

            $statement->execute([
                ':contact_user_id' => $contactUserId,
                ':contact_name' => $contactName,
                ':id' => (int) $contactId,
                ':user_id' => $userId,
            ]);

            responseJson(
                message: 'Contact updated successfully',
                statusCode: 200
            );

        } catch (\PDOException $e) {
            if ($e->getCode() === '23000') {
                responseJson(
                    message: 'Contact already exists',
                    statusCode: 409
                );
                return;
            }

            responseJson(message: 'Failed to update contact', statusCode: 500);
        }
    }

    // DELETE: Menghapus kontak
    public static function destroy(): void
    {
        $userId = self::getUserId();

        if (!$userId) {
            responseJson(message: 'Invalid user identity', statusCode: 401);
            return;
        }

        $data = self::getInput();

        if (!$data) {
            responseJson(message: 'Invalid request body', statusCode: 400);
            return;
        }

        $contactId = $data['contact_id'] ?? null;

        if (
            filter_var($contactId, FILTER_VALIDATE_INT) === false ||
            (int) $contactId <= 0
        ) {
            responseJson(
                message: 'Valid contact ID is required',
                statusCode: 422
            );
            return;
        }

        try {
            $db = DB::getInstance();

            $statement = $db->prepare(
                'DELETE FROM contacts
                 WHERE id = :id AND user_id = :user_id'
            );

            $statement->execute([
                ':id' => (int) $contactId,
                ':user_id' => $userId,
            ]);

            if ($statement->rowCount() === 0) {
                responseJson(message: 'Contact not found', statusCode: 404);
                return;
            }

            responseJson(
                message: 'Contact deleted successfully',
                statusCode: 200
            );
        } catch (\PDOException $e) {
            responseJson(message: 'Failed to delete contact', statusCode: 500);
        }
    }
}