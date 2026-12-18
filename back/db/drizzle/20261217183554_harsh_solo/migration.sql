ALTER TABLE "product" ALTER COLUMN "minimum_quantity" SET DEFAULT 1;--> statement-breakpoint
ALTER TABLE "product" ALTER COLUMN "minimum_quantity" SET NOT NULL;--> statement-breakpoint
ALTER TABLE "product" ALTER COLUMN "base_price" SET DEFAULT 1;--> statement-breakpoint
ALTER TABLE "product" ALTER COLUMN "base_price" SET NOT NULL;--> statement-breakpoint
ALTER TABLE "product" ALTER COLUMN "active" SET DEFAULT true;--> statement-breakpoint
ALTER TABLE "product" ALTER COLUMN "active" SET NOT NULL;--> statement-breakpoint
ALTER TABLE "tag" ALTER COLUMN "active" SET DEFAULT true;--> statement-breakpoint
ALTER TABLE "tag" ALTER COLUMN "active" SET NOT NULL;--> statement-breakpoint
ALTER TABLE "user_role" DROP CONSTRAINT "user_role_user_id_users_id_fkey", ADD CONSTRAINT "user_role_user_id_users_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE CASCADE;