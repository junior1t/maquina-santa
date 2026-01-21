CREATE TABLE `prayerRequests` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int,
	`category` enum('saude','relacionamentos','trabalho','financas','fe','familia','emocional','outro') NOT NULL,
	`title` varchar(255) NOT NULL,
	`description` text NOT NULL,
	`biblicalAdvice` text,
	`verses` text,
	`status` enum('pending','answered','archived') NOT NULL DEFAULT 'pending',
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `prayerRequests_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
ALTER TABLE `prayerRequests` ADD CONSTRAINT `prayerRequests_userId_users_id_fk` FOREIGN KEY (`userId`) REFERENCES `users`(`id`) ON DELETE no action ON UPDATE no action;