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
) ENGINE=InnoDB AUTO_INCREMENT=7 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- Dumping data for table chat-app.chats: ~5 rows (approximately)
INSERT INTO `chats` (`id`, `reference`, `user_id`, `user_id2`, `message`, `image`, `file`, `created_at`, `updated_at`, `deleted_at`) VALUES
	(2, NULL, 'f216d0c853813c261cf2420c7fb81bb9', '8d79c606e10911f183d898fa9bde55bc', 'Halo, ini pesan pengujian Chatly!', NULL, NULL, '2026-11-30 16:14:50', '2026-11-30 16:14:50', NULL),
	(3, NULL, 'f216d0c853813c261cf2420c7fb81bb9', 'ce81c7776362f1c6598809c633ebca20', 'halo najwa', NULL, NULL, '2026-12-13 05:50:42', '2026-12-13 05:50:42', NULL),
	(4, NULL, 'f216d0c853813c261cf2420c7fb81bb9', '5123e482b28b5b4dfceedd27d6feefea', '', '/storage/850efbfbaddd580c59edd75ec6009a67.jpg', NULL, '2026-12-13 06:52:08', '2026-12-13 06:52:08', NULL),
	(5, NULL, 'f216d0c853813c261cf2420c7fb81bb9', 'ce81c7776362f1c6598809c633ebca20', '', '/storage/085c4cbe797aa7f5372d5127a1e9ed4c.jpg', NULL, '2026-12-13 06:53:20', '2026-12-13 06:53:20', NULL),
	(6, NULL, 'f216d0c853813c261cf2420c7fb81bb9', 'ce81c7776362f1c6598809c633ebca20', 'Hai, ini aku', NULL, NULL, '2026-12-13 08:07:31', '2026-12-13 08:07:31', NULL);

-- Dumping structure for table chat-app.contacts
CREATE TABLE IF NOT EXISTS `contacts` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `user_id` char(32) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NOT NULL,
  `contact_user_id` char(32) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NOT NULL,
  `contact_name` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NOT NULL,
  `created_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `unique_user_contact` (`user_id`,`contact_user_id`),
  KEY `idx_contact_user` (`contact_user_id`),
  CONSTRAINT `fk_contacts_owner` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE,
  CONSTRAINT `fk_contacts_target` FOREIGN KEY (`contact_user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=10 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- Dumping data for table chat-app.contacts: ~5 rows (approximately)
INSERT INTO `contacts` (`id`, `user_id`, `contact_user_id`, `contact_name`, `created_at`) VALUES
	(2, 'f216d0c853813c261cf2420c7fb81bb9', 'ce81c7776362f1c6598809c633ebca20', 'Najwa', '2026-12-13 05:11:23'),
	(3, 'f216d0c853813c261cf2420c7fb81bb9', '69b74d934c4a51982bf18d43edac66af', 'Arvin', '2026-12-13 05:12:27'),
	(6, 'ce81c7776362f1c6598809c633ebca20', 'f216d0c853813c261cf2420c7fb81bb9', 'Ardhia', '2026-12-13 06:32:19'),
	(7, 'ce81c7776362f1c6598809c633ebca20', '69b74d934c4a51982bf18d43edac66af', 'Arvin new', '2026-12-13 06:35:19'),
	(9, 'f216d0c853813c261cf2420c7fb81bb9', 'cbe023f1b4bab50d5dca10c96d902573', 'Shaka', '2026-12-13 07:21:16');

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

-- Dumping data for table chat-app.users: ~20 rows (approximately)
INSERT INTO `users` (`legacy_id`, `id`, `name`, `phone`, `password_hash`, `profile_picture`, `created_at`) VALUES
	(NULL, '134f09663472953ea68773206d1c5f61', 'Pengujian Race', '081334567891', '$2y$12$IwnxfcaVJZBU.84YfgHL9.7UJWgl/9Rvnh8Iv4p3ThyMInLmnf1G2', '', '2026-12-13 14:09:50'),
	(NULL, '20036b53614ae979e039e0d1d97e146a', 'Uji Coba', '081234567807', '$2y$12$KRWwzGN2ulZqeCPsfNtAz.buCO6IKIHTpCnthCfqAd3mSka0fTWr6', 'avatar-test.png', '2026-12-14 14:56:37'),
	(NULL, '2422f483fbebe10a8183b4594c0d24db', 'Uji Coba', '081234567810', '$2y$12$gE68ZCtjsnNc6JmYI7p.ZOfwChHJ8EB44dg4S43a48v0LRx0sR7PK', 'avatar-test.png', '2026-12-14 14:56:37'),
	(NULL, '2642e7f9ec0e3108b07a7da097d959e7', 'Uji Coba', '081234567803', '$2y$12$XMW5pGAS0B4QugWPzwEqx.ewMhDEOPUHHAxK/MS66.GgimOrvVuia', 'avatar-test.png', '2026-12-14 14:56:26'),
	(NULL, '26c7678dd7d32a85693ad450b9611979', 'Uji Coba', '081234567801', '$2y$12$xA0XFBrioi3cLi8YjGNoduIhrnXKFxD/eGekE/EOFXsXZjx1pZfNa', 'avatar-test.png', '2026-12-14 14:56:35'),
	(NULL, '41f3f922249a1e6387c367b8320ed6f3', 'Uji Coba', '081234567809', '$2y$12$lu0SH2SGlRlou0uenJUtoerQ6pDUjDB4fxC5OOxxNbUCvgzqOuTKW', 'avatar-test.png', '2026-12-14 14:56:37'),
	(NULL, '421c021c56a15812d0d3f9c30d57d6c2', 'Uji Coba', '081234567804', '$2y$12$KDxPCQWdquBiiIQA7wQROOZk2hK3p.rjvlm7nQT7pRk91lS/MXqtO', 'avatar-test.png', '2026-12-14 14:56:32'),
	(NULL, '5123e482b28b5b4dfceedd27d6feefea', 'Alya', '081200000004', '$2y$12$wNzQhiqARv8UXddz7ukxBOMBIQJRF9hKwVomqt7GtI/iEEMhx64fW', 'http://127.0.0.1/Chat-App-PHP-HTML-Javascript/backend/storage/e688ff9bb97cf2f4174d3fa38822c909.jpg', '2026-12-13 04:59:17'),
	(NULL, '653bc2a3711a01c3f5d72e511e70c343', 'Uji Coba', '081234567806', '$2y$12$gz2JNwgq0sPl/p1XJYS47uw6xmj8nEXs9KvGFA.1TmX0cBPAgi49q', 'avatar-test.png', '2026-12-14 14:56:38'),
	(NULL, '69b74d934c4a51982bf18d43edac66af', 'Arvin', '081200000002', '$2y$12$90T45im8d3TnopAFMwLmouMKmKyp0RDgsI0SC5mVXBUkw1Zpi6gw2', 'http://127.0.0.1/Chat-App-PHP-HTML-Javascript/backend/storage/e29a1b11fac85d14a7166a9494b44416.jpg', '2026-12-13 04:56:35'),
	(NULL, '831871e95e5690ad5a6b1f7498eba3c3', 'Uji Coba', '081234567808', '$2y$12$9qjCeDSFE66Nx0RH3nrHS.YDERdGFZ3yoeJX1bpvSDpdZ7vNtedNa', 'avatar-test.png', '2026-12-14 14:56:38'),
	(1, '8d79c606e10911f183d898fa9bde55bc', 'Ardhia', '081234567890', NULL, 'avatar-test.png', '2026-11-15 15:01:59'),
	(NULL, 'a8b01c5c6822ac5fa6b6b37f1699e135', 'Coba Tes', '081234567891', '$2y$12$yY.4Ex5rF/9/YLaF7Af77OCvo.2c.s9Z6G9dyUi/nVSa.44f/Orf.', '', '2026-12-12 15:06:47'),
	(NULL, 'ca84b8c6bd3540fe921d3305e3fa815d', 'Uji Coba', '081234567802', '$2y$12$cApd9854/E9N8eEq1nLy5.mKe5O.7UKpKX37gV4yq5aqS9WmrWJUK', 'avatar-test.png', '2026-12-14 14:56:34'),
	(NULL, 'cbe023f1b4bab50d5dca10c96d902573', 'Shaka', '081200000003', '$2y$12$4s/FmNsC0u6YigI.Q9c3C.8mHT0yEZJN548Gra7mOrulw7tHE7PL2', 'http://127.0.0.1/Chat-App-PHP-HTML-Javascript/backend/storage/5e0d233db93d05a2765e45d2d0765e0b.jpg', '2026-12-13 04:58:16'),
	(NULL, 'ce81c7776362f1c6598809c633ebca20', 'Najwa', '081200000001', '$2y$12$aTeGEZjHU.kEFUpMqwCjhOagG.Xe1kw7hHQEiLeSeqyAGdpZsx..a', 'http://127.0.0.1/Chat-App-PHP-HTML-Javascript/backend/storage/c3615bb9c950a061aa075ff6788ba4e8.jpg', '2026-12-13 04:50:46'),
	(NULL, 'd3253ca3c4476c17410dc9d0e0d95f69', 'Uji Coba', '081234567805', '$2y$12$s3Ghy6qS2UQlHtYhiREVlul4MNu1QsdzqzsDi2ohmTr7WYrE.cni.', 'avatar-test.png', '2026-12-14 14:56:38'),
	(NULL, 'da1b40a370671ec6109609f79fb6a61b', 'Tika', '081500000001', '$2y$12$xBmPcpTKFRrRNhhj2jn/PuE.6WsCICTYecZkhGZrmEiAxIAjJInxC', 'http://127.0.0.1/Chat-App-PHP-HTML-Javascript/backend/storage/4280b8e0c36f3508ded495aeed689852.jpg', '2026-12-13 07:45:34'),
	(NULL, 'f0241d4bb05144bcc91b9d0805c15e9c', 'Pengguna Pengujian', '089876543210', '$2y$12$E2XjJjGpUUUkLV/jjUSgG.ob49lMcNOd5SOoYb9peVwAIlvV2JV6.', '/storage/foto.jpg', '2026-12-13 08:33:41'),
	(NULL, 'f216d0c853813c261cf2420c7fb81bb9', 'Ardhia', '081199887766', '$2y$12$7poMn0Q4iIkZLxguKCJ42OYq6/EJ48g9gHobmRgrS69SD7I5o9Q86', 'http://127.0.0.1/Chat-App-PHP-HTML-Javascript/backend/storage/befba49aa54b690c73b463dc35d565d7.jpg', '2026-11-30 15:31:20');

/*!40103 SET TIME_ZONE=IFNULL(@OLD_TIME_ZONE, 'system') */;
/*!40101 SET SQL_MODE=IFNULL(@OLD_SQL_MODE, '') */;
/*!40014 SET FOREIGN_KEY_CHECKS=IFNULL(@OLD_FOREIGN_KEY_CHECKS, 1) */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40111 SET SQL_NOTES=IFNULL(@OLD_SQL_NOTES, 1) */;
