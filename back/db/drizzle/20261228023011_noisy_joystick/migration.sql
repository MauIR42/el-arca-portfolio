CREATE TYPE "product_status" AS ENUM('draft', 'ready', 'archived');--> statement-breakpoint
CREATE TYPE "upload_status" AS ENUM('pending', 'uploaded', 'processing', 'completed', 'failed', 'expired');