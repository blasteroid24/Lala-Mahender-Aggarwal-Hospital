ALTER TABLE "settings" ALTER COLUMN "key" SET DATA TYPE text;--> statement-breakpoint
ALTER TABLE "hero_slides" ADD COLUMN "image_focus_x" integer DEFAULT 50 NOT NULL;--> statement-breakpoint
ALTER TABLE "hero_slides" ADD COLUMN "image_focus_y" integer DEFAULT 50 NOT NULL;--> statement-breakpoint
DROP TYPE "public"."setting_key";