CREATE TYPE "public"."draft_op" AS ENUM('save', 'delete', 'reorder');--> statement-breakpoint
CREATE TABLE "content_drafts" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"entity" "content_entity" NOT NULL,
	"entity_id" text NOT NULL,
	"op" "draft_op" NOT NULL,
	"payload" jsonb,
	"base" jsonb,
	"module" "admin_module" NOT NULL,
	"updated_by" text,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
ALTER TABLE "content_drafts" ADD CONSTRAINT "content_drafts_updated_by_user_id_fk" FOREIGN KEY ("updated_by") REFERENCES "public"."user"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
CREATE UNIQUE INDEX "content_drafts_entity_entity_id_index" ON "content_drafts" USING btree ("entity","entity_id");