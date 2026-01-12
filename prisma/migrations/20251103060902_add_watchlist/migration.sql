-- AlterTable
ALTER TABLE `Watchlist` ADD COLUMN `status` ENUM('To_Watch', 'watched') NOT NULL DEFAULT 'To_Watch';
