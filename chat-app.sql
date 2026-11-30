-- --------------------------------------------------------
-- Host:                         127.0.0.1
-- Server version:               8.4.3 - MySQL Community Server - GPL
-- Server OS:                    Win64
-- HeidiSQL Version:             12.8.0.6908
-- --------------------------------------------------------

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET NAMES utf8 */;
/*!50503 SET NAMES utf8mb4 */;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;


-- Dumping database structure for chat-app
CREATE DATABASE IF NOT EXISTS `chat-app` /*!40100 DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci */ /*!80016 DEFAULT ENCRYPTION='N' */;
USE `chat-app`;

-- Dumping structure for table chat-app.chats
CREATE TABLE IF NOT EXISTS `chats` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `reference` varchar(255) COLLATE utf8mb4_general_ci DEFAULT NULL,
  `user_id` char(32) COLLATE utf8mb4_general_ci NOT NULL,
  `user_id2` char(32) COLLATE utf8mb4_general_ci NOT NULL,
  `message` text COLLATE utf8mb4_general_ci,
  `image` varchar(255) COLLATE utf8mb4_general_ci DEFAULT NULL,
  `file` varchar(255) COLLATE utf8mb4_general_ci DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  `deleted_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `idx_sender` (`user_id`),
  KEY `idx_receiver` (`user_id2`),
  CONSTRAINT `fk_messages_receiver` FOREIGN KEY (`user_id2`) REFERENCES `users` (`id`),
  CONSTRAINT `fk_messages_sender` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=3 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- Dumping data for table chat-app.chats: ~1 rows (approximately)
INSERT INTO `chats` (`id`, `reference`, `user_id`, `user_id2`, `message`, `image`, `file`, `created_at`, `updated_at`, `deleted_at`) VALUES
	(2, NULL, 'f216d0c853813c261cf2420c7fb81bb9', '8d79c606e10911f183d898fa9bde55bc', 'Halo, ini pesan pengujian Chatly!', NULL, NULL, '2026-11-30 16:14:50', '2026-11-30 16:14:50', NULL);

-- Dumping structure for table chat-app.users
CREATE TABLE IF NOT EXISTS `users` (
  `legacy_id` int unsigned DEFAULT NULL,
  `id` char(32) COLLATE utf8mb4_general_ci NOT NULL,
  `name` varchar(100) COLLATE utf8mb4_general_ci NOT NULL,
  `phone` varchar(20) COLLATE utf8mb4_general_ci NOT NULL,
  `password_hash` varchar(255) COLLATE utf8mb4_general_ci DEFAULT NULL,
  `profile_picture` varchar(255) COLLATE utf8mb4_general_ci DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `phone` (`phone`),
  UNIQUE KEY `unique_legacy_id` (`legacy_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- Dumping data for table chat-app.users: ~4 rows (approximately)
INSERT INTO `users` (`legacy_id`, `id`, `name`, `phone`, `password_hash`, `profile_picture`, `created_at`) VALUES
	(NULL, '2f9929b010c951057c1c12c7213d903a', 'Pengguna Tes 3', '088123456789', '$2y$10$bV8Nk1uR1n39MbFOiaSh2.uFHN99.EeJKcOyejJKXL7rvdx3BUMU6', 'avatar-test.png', '2026-11-15 15:43:48'),
	(1, '8d79c606e10911f183d898fa9bde55bc', 'Ardhia', '081234567890', NULL, 'avatar-test.png', '2026-11-15 15:01:59'),
	(NULL, 'f216d0c853813c261cf2420c7fb81bb9', 'Ardhia', '081199887766', '$2y$12$aTNDthM2ErYLlSj22LNm4O50bQTDkfytm2i9x4r3NR8hSfVO.lT8u', 'http://127.0.0.1/Chat-App-PHP-HTML-Javascript/backend/storage/befba49aa54b690c73b463dc35d565d7.jpg', '2026-11-30 15:31:20'),
	(0, 'f7f5e3bc385daeef85c32c2710bb743e', 'Pengguna Tes', '089876543210', NULL, 'avatar-test.png', '2026-11-15 15:35:05');

/*!40103 SET TIME_ZONE=IFNULL(@OLD_TIME_ZONE, 'system') */;
/*!40101 SET SQL_MODE=IFNULL(@OLD_SQL_MODE, '') */;
/*!40014 SET FOREIGN_KEY_CHECKS=IFNULL(@OLD_FOREIGN_KEY_CHECKS, 1) */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40111 SET SQL_NOTES=IFNULL(@OLD_SQL_NOTES, 1) */;
