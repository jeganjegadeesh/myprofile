-- ============================================================================
-- Upgrade existing cPanel MariaDB database to Multi-User + Design A
-- Run this in phpMyAdmin SQL tab on your existing `klupjyap_jegan` database
-- (preserves all existing portfolio data and assigns it to your admin account).
-- ============================================================================

SET NAMES utf8mb4;
SET FOREIGN_KEY_CHECKS = 0;

ALTER TABLE `portfolio_admins`
  ADD COLUMN `slug` VARCHAR(100) NULL DEFAULT NULL AFTER `email`,
  ADD COLUMN `role` VARCHAR(20) NOT NULL DEFAULT 'user' AFTER `password`,
  ADD COLUMN `is_active` TINYINT(1) NOT NULL DEFAULT 1 AFTER `role`,
  ADD COLUMN `is_primary` TINYINT(1) NOT NULL DEFAULT 0 AFTER `is_active`,
  ADD UNIQUE KEY `portfolio_admins_slug_unique` (`slug`),
  ADD KEY `portfolio_admins_role_index` (`role`),
  ADD KEY `portfolio_admins_is_primary_index` (`is_primary`);

SET @primary_admin_id := (SELECT `id` FROM `portfolio_admins` ORDER BY `id` ASC LIMIT 1);

UPDATE `portfolio_admins`
SET `slug` = 'owner', `role` = 'admin', `is_active` = 1, `is_primary` = 1
WHERE `id` = @primary_admin_id;

ALTER TABLE `portfolio_profile` ADD COLUMN `user_id` BIGINT UNSIGNED NULL DEFAULT NULL AFTER `id`;
UPDATE `portfolio_profile` SET `user_id` = @primary_admin_id WHERE `user_id` IS NULL;
ALTER TABLE `portfolio_profile` ADD CONSTRAINT `portfolio_profile_user_id_foreign` FOREIGN KEY (`user_id`) REFERENCES `portfolio_admins` (`id`) ON DELETE CASCADE;

ALTER TABLE `portfolio_hero_sections` ADD COLUMN `user_id` BIGINT UNSIGNED NULL DEFAULT NULL AFTER `id`;
UPDATE `portfolio_hero_sections` SET `user_id` = @primary_admin_id WHERE `user_id` IS NULL;
ALTER TABLE `portfolio_hero_sections` ADD CONSTRAINT `portfolio_hero_sections_user_id_foreign` FOREIGN KEY (`user_id`) REFERENCES `portfolio_admins` (`id`) ON DELETE CASCADE;

ALTER TABLE `portfolio_about_sections` ADD COLUMN `user_id` BIGINT UNSIGNED NULL DEFAULT NULL AFTER `id`;
UPDATE `portfolio_about_sections` SET `user_id` = @primary_admin_id WHERE `user_id` IS NULL;
ALTER TABLE `portfolio_about_sections` ADD CONSTRAINT `portfolio_about_sections_user_id_foreign` FOREIGN KEY (`user_id`) REFERENCES `portfolio_admins` (`id`) ON DELETE CASCADE;

ALTER TABLE `portfolio_about_highlights` ADD COLUMN `user_id` BIGINT UNSIGNED NULL DEFAULT NULL AFTER `id`;
UPDATE `portfolio_about_highlights` SET `user_id` = @primary_admin_id WHERE `user_id` IS NULL;
ALTER TABLE `portfolio_about_highlights` ADD CONSTRAINT `portfolio_about_highlights_user_id_foreign` FOREIGN KEY (`user_id`) REFERENCES `portfolio_admins` (`id`) ON DELETE CASCADE;

ALTER TABLE `portfolio_about_statistics` ADD COLUMN `user_id` BIGINT UNSIGNED NULL DEFAULT NULL AFTER `id`;
UPDATE `portfolio_about_statistics` SET `user_id` = @primary_admin_id WHERE `user_id` IS NULL;
ALTER TABLE `portfolio_about_statistics` ADD CONSTRAINT `portfolio_about_statistics_user_id_foreign` FOREIGN KEY (`user_id`) REFERENCES `portfolio_admins` (`id`) ON DELETE CASCADE;

ALTER TABLE `portfolio_website_settings`
  ADD COLUMN `user_id` BIGINT UNSIGNED NULL DEFAULT NULL AFTER `id`,
  ADD COLUMN `design_template` VARCHAR(40) NOT NULL DEFAULT 'design_a' AFTER `theme_accent_color`;
UPDATE `portfolio_website_settings` SET `user_id` = @primary_admin_id WHERE `user_id` IS NULL;
ALTER TABLE `portfolio_website_settings` ADD CONSTRAINT `portfolio_website_settings_user_id_foreign` FOREIGN KEY (`user_id`) REFERENCES `portfolio_admins` (`id`) ON DELETE CASCADE;

ALTER TABLE `portfolio_skill_categories` ADD COLUMN `user_id` BIGINT UNSIGNED NULL DEFAULT NULL AFTER `id`;
UPDATE `portfolio_skill_categories` SET `user_id` = @primary_admin_id WHERE `user_id` IS NULL;
ALTER TABLE `portfolio_skill_categories`
  DROP INDEX `portfolio_skill_categories_slug_unique`,
  ADD UNIQUE KEY `portfolio_skill_categories_user_id_slug_unique` (`user_id`, `slug`),
  ADD CONSTRAINT `portfolio_skill_categories_user_id_foreign` FOREIGN KEY (`user_id`) REFERENCES `portfolio_admins` (`id`) ON DELETE CASCADE;

ALTER TABLE `portfolio_skills` ADD COLUMN `user_id` BIGINT UNSIGNED NULL DEFAULT NULL AFTER `id`;
UPDATE `portfolio_skills` SET `user_id` = @primary_admin_id WHERE `user_id` IS NULL;
ALTER TABLE `portfolio_skills` ADD CONSTRAINT `portfolio_skills_user_id_foreign` FOREIGN KEY (`user_id`) REFERENCES `portfolio_admins` (`id`) ON DELETE CASCADE;

ALTER TABLE `portfolio_project_categories` ADD COLUMN `user_id` BIGINT UNSIGNED NULL DEFAULT NULL AFTER `id`;
UPDATE `portfolio_project_categories` SET `user_id` = @primary_admin_id WHERE `user_id` IS NULL;
ALTER TABLE `portfolio_project_categories`
  DROP INDEX `portfolio_project_categories_slug_unique`,
  ADD UNIQUE KEY `portfolio_project_categories_user_id_slug_unique` (`user_id`, `slug`),
  ADD CONSTRAINT `portfolio_project_categories_user_id_foreign` FOREIGN KEY (`user_id`) REFERENCES `portfolio_admins` (`id`) ON DELETE CASCADE;

ALTER TABLE `portfolio_projects` ADD COLUMN `user_id` BIGINT UNSIGNED NULL DEFAULT NULL AFTER `id`;
UPDATE `portfolio_projects` SET `user_id` = @primary_admin_id WHERE `user_id` IS NULL;
ALTER TABLE `portfolio_projects`
  DROP INDEX `portfolio_projects_slug_unique`,
  ADD UNIQUE KEY `portfolio_projects_user_id_slug_unique` (`user_id`, `slug`),
  ADD CONSTRAINT `portfolio_projects_user_id_foreign` FOREIGN KEY (`user_id`) REFERENCES `portfolio_admins` (`id`) ON DELETE CASCADE;

ALTER TABLE `portfolio_experiences` ADD COLUMN `user_id` BIGINT UNSIGNED NULL DEFAULT NULL AFTER `id`;
UPDATE `portfolio_experiences` SET `user_id` = @primary_admin_id WHERE `user_id` IS NULL;
ALTER TABLE `portfolio_experiences` ADD CONSTRAINT `portfolio_experiences_user_id_foreign` FOREIGN KEY (`user_id`) REFERENCES `portfolio_admins` (`id`) ON DELETE CASCADE;

ALTER TABLE `portfolio_education` ADD COLUMN `user_id` BIGINT UNSIGNED NULL DEFAULT NULL AFTER `id`;
UPDATE `portfolio_education` SET `user_id` = @primary_admin_id WHERE `user_id` IS NULL;
ALTER TABLE `portfolio_education` ADD CONSTRAINT `portfolio_education_user_id_foreign` FOREIGN KEY (`user_id`) REFERENCES `portfolio_admins` (`id`) ON DELETE CASCADE;

ALTER TABLE `portfolio_certifications` ADD COLUMN `user_id` BIGINT UNSIGNED NULL DEFAULT NULL AFTER `id`;
UPDATE `portfolio_certifications` SET `user_id` = @primary_admin_id WHERE `user_id` IS NULL;
ALTER TABLE `portfolio_certifications` ADD CONSTRAINT `portfolio_certifications_user_id_foreign` FOREIGN KEY (`user_id`) REFERENCES `portfolio_admins` (`id`) ON DELETE CASCADE;

ALTER TABLE `portfolio_social_links` ADD COLUMN `user_id` BIGINT UNSIGNED NULL DEFAULT NULL AFTER `id`;
UPDATE `portfolio_social_links` SET `user_id` = @primary_admin_id WHERE `user_id` IS NULL;
ALTER TABLE `portfolio_social_links` ADD CONSTRAINT `portfolio_social_links_user_id_foreign` FOREIGN KEY (`user_id`) REFERENCES `portfolio_admins` (`id`) ON DELETE CASCADE;

ALTER TABLE `portfolio_contact_messages` ADD COLUMN `user_id` BIGINT UNSIGNED NULL DEFAULT NULL AFTER `id`;
UPDATE `portfolio_contact_messages` SET `user_id` = @primary_admin_id WHERE `user_id` IS NULL;
ALTER TABLE `portfolio_contact_messages` ADD CONSTRAINT `portfolio_contact_messages_user_id_foreign` FOREIGN KEY (`user_id`) REFERENCES `portfolio_admins` (`id`) ON DELETE CASCADE;

SET FOREIGN_KEY_CHECKS = 1;
