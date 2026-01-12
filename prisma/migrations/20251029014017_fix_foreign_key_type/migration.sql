/*
  Warnings:

  - You are about to alter the column `user_id` on the `UserLogin` table. The data in that column could be lost. The data in that column will be cast from `UnsignedInt` to `Int`.
  - A unique constraint covering the columns `[title]` on the table `Movies` will be added. If there are existing duplicate values, this will fail.

*/
-- AlterTable
ALTER TABLE `UserLogin` MODIFY `user_id` INTEGER NOT NULL;

-- CreateIndex
CREATE UNIQUE INDEX `Movies_title_key` ON `Movies`(`title`);

-- AddForeignKey
ALTER TABLE `UserLogin` ADD CONSTRAINT `UserLogin_user_id_fkey` FOREIGN KEY (`user_id`) REFERENCES `User`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Movies` ADD CONSTRAINT `Movies_created_by_fkey` FOREIGN KEY (`created_by`) REFERENCES `User`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Review` ADD CONSTRAINT `Review_movie_id_fkey` FOREIGN KEY (`movie_id`) REFERENCES `Movies`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Review` ADD CONSTRAINT `Review_user_id_fkey` FOREIGN KEY (`user_id`) REFERENCES `User`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Watchlist` ADD CONSTRAINT `Watchlist_user_id_fkey` FOREIGN KEY (`user_id`) REFERENCES `User`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Watchlist` ADD CONSTRAINT `Watchlist_movie_id_fkey` FOREIGN KEY (`movie_id`) REFERENCES `Movies`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `MovieAvailability` ADD CONSTRAINT `MovieAvailability_movie_id_fkey` FOREIGN KEY (`movie_id`) REFERENCES `Movies`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `MovieAvailability` ADD CONSTRAINT `MovieAvailability_platform_id_fkey` FOREIGN KEY (`platform_id`) REFERENCES `Platform`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `MovieAvailability` ADD CONSTRAINT `MovieAvailability_region_id_fkey` FOREIGN KEY (`region_id`) REFERENCES `Region`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `UserActivityLog` ADD CONSTRAINT `UserActivityLog_user_id_fkey` FOREIGN KEY (`user_id`) REFERENCES `User`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Recommendation` ADD CONSTRAINT `Recommendation_user_id_fkey` FOREIGN KEY (`user_id`) REFERENCES `User`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Recommendation` ADD CONSTRAINT `Recommendation_recommended_movie_id_fkey` FOREIGN KEY (`recommended_movie_id`) REFERENCES `Movies`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;
