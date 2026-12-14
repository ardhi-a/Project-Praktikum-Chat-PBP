<?php

declare(strict_types=1);

namespace Models;

use Lib\DB;

class User
{
    public static function create(array $attributes): string
    {
        $db = DB::getInstance();

        // Kunci agar registrasi bersamaan diproses satu per satu (maks. tunggu 5 detik)
        $locked = (int) $db->query("SELECT GET_LOCK('chatly_register', 5)")->fetchColumn();

        if ($locked !== 1) {
            throw new \RuntimeException('Could not acquire registration lock');
        }

        try {
            $db->beginTransaction();

            // Buat ID unik, ulangi jika ternyata sudah dipakai
            $check = $db->prepare('SELECT 1 FROM users WHERE id = :id LIMIT 1');

            do {
                $id = bin2hex(random_bytes(16));
                $check->execute([':id' => $id]);
            } while ($check->fetchColumn() !== false);

            $statement = $db->prepare(
                'INSERT INTO users (id, name, phone, password_hash, profile_picture)
                VALUES (:id, :name, :phone, :password_hash, :profile_picture)'
            );

            $statement->execute([
                ':id' => $id,
                ':name' => $attributes['name'],
                ':phone' => $attributes['phone'],
                ':password_hash' => $attributes['password_hash'],
                ':profile_picture' => $attributes['profile_picture'],
            ]);

            $db->commit();

            return $id;
        } catch (\Throwable $e) {
            if ($db->inTransaction()) {
                $db->rollBack();
            }
            throw $e;
        } finally {
            $db->query("SELECT RELEASE_LOCK('chatly_register')");
        }
    }

    public static function findByPhone(string $phone): ?array
    {
        $db = DB::getInstance();

        $statement = $db->prepare(
            'SELECT id, name, phone, password_hash, profile_picture
            FROM users
            WHERE phone = :phone
            LIMIT 1'
        );

        $statement->execute([
            ':phone' => $phone,
        ]);

        $user = $statement->fetch(\PDO::FETCH_ASSOC);

        return $user ?: null;
    }

    public static function findById(string $id): ?array
    {
        $db = DB::getInstance();

        $statement = $db->prepare(
            'SELECT id, name, phone, profile_picture
             FROM users
             WHERE id = :id
             LIMIT 1'
        );

        $statement->execute([
            ':id' => $id,
        ]);

        $user = $statement->fetch(\PDO::FETCH_ASSOC);

        return $user ?: null;
    }
    
}