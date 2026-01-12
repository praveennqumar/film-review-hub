-- CreateTable
CREATE TABLE `Movies` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `title` VARCHAR(255) NOT NULL,
    `description` TEXT NULL,
    `genre` VARCHAR(100) NULL,
    `language` VARCHAR(50) NULL,
    `director` VARCHAR(100) NULL,
    `cast` TEXT NULL,
    `release_year` INTEGER NULL,
    `poster_url` TEXT NULL,
    `rating` DOUBLE NOT NULL DEFAULT 0.0,
    `approved` BOOLEAN NOT NULL DEFAULT false,
    `created_by` INTEGER NOT NULL,
    `created_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updated_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
