<?php

declare(strict_types=1);

namespace Controllers;

use Lib\DB;
use function Lib\responseJson;

class AccountController
{
    public static function destroy(): void
    {
        // Memastikan pengguna sudah login
        $payload = \Lib\JWTAuth::authenticate();
        $userId = $payload['sub'] ?? null;

        if (!is_string($userId) || $userId === '') {
            responseJson(
                message: 'Invalid user identity',
                statusCode: 401
            );
            return;
        }

        $db = DB::getInstance();

        try {
            // Memulai transaksi
            $db->beginTransaction();

            // Menghapus seluruh pesan pengguna
            $deleteChats = $db->prepare(
                'DELETE FROM chats
                 WHERE user_id = :user_id
                    OR user_id2 = :user_id2'
            );

            $deleteChats->execute([
                ':user_id' => $userId,
                ':user_id2' => $userId,
            ]);

            // Menghapus kontak milik pengguna dan
            // kontak yang merujuk kepada pengguna
            $deleteContacts = $db->prepare(
                'DELETE FROM contacts
                 WHERE user_id = :user_id
                    OR contact_user_id = :contact_user_id'
            );

            $deleteContacts->execute([
                ':user_id' => $userId,
                ':contact_user_id' => $userId,
            ]);

            // Menghapus akun pengguna
            $deleteUser = $db->prepare(
                'DELETE FROM users WHERE id = :user_id'
            );

            $deleteUser->execute([
                ':user_id' => $userId,
            ]);

            if ($deleteUser->rowCount() === 0) {
                $db->rollBack();

                responseJson(
                    message: 'User not found',
                    statusCode: 404
                );
                return;
            }

            // Menyimpan seluruh perubahan
            $db->commit();

            responseJson(
                data: [],
                message: 'Account deleted successfully',
                statusCode: 200
            );

        } catch (\Throwable $e) {
            if ($db->inTransaction()) {
                $db->rollBack();
            }

            responseJson(
                message: 'Failed to delete account',
                statusCode: 500
            );
        }
    }
}