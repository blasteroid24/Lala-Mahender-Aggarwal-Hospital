-- Stage 5: settings that used to be typed into components (D-047). Only runs its inserts on a database that already
-- has content — on an empty database `pnpm db:seed` writes these rows itself.
INSERT INTO "settings" ("key", "value")
SELECT 'home_headings', '{"centres": {"eyebrow": "Our specialities", "title": "Centres of Excellence", "description": "Specialist teams working together, so every patient gets coordinated, complete care."}, "facilities": {"eyebrow": "Infrastructure", "title": "World-class facilities", "description": "Modern equipment and purpose-built spaces that support safer, faster care."}, "quality": {"title": "Quality & Safety", "description": "The everyday standards behind every treatment."}, "stories": {"eyebrow": "Patient stories", "title": "What our patients say", "description": "Words from patients and families we have had the privilege to care for."}, "faq": {"eyebrow": "FAQ", "title": "Frequently asked questions", "description": "Can’t find what you’re looking for? Our front desk is happy to help."}}'::jsonb
WHERE EXISTS (SELECT 1 FROM "settings" WHERE "key" = 'branding')
ON CONFLICT ("key") DO NOTHING;--> statement-breakpoint
INSERT INTO "settings" ("key", "value")
SELECT 'specialities_hero', '{"title": "Centres of excellence", "accent": "excellence", "description": "Integrated departments where specialists, nurses and technology work together around you."}'::jsonb
WHERE EXISTS (SELECT 1 FROM "settings" WHERE "key" = 'branding')
ON CONFLICT ("key") DO NOTHING;--> statement-breakpoint
INSERT INTO "settings" ("key", "value")
SELECT 'contact_hero', '{"title": "We’re here for you", "accent": "for you", "description": "Reach our team any time — for appointments, reports, insurance or just a question."}'::jsonb
WHERE EXISTS (SELECT 1 FROM "settings" WHERE "key" = 'branding')
ON CONFLICT ("key") DO NOTHING;--> statement-breakpoint
UPDATE "settings" SET "value" = '{"hero": {"title": "Healing with heart since 1994", "accent": "heart", "description": "Lala Mahendra Aggarwal Hospital was founded with a single mission: world-class medicine with a human touch that reaches every patient."}, "values": {"eyebrow": "What guides us", "title": "Our core values", "accent": "values"}, "journey": {"eyebrow": "Our journey", "title": "Milestones that shaped us", "accent": "shaped"}}'::jsonb || "value"
WHERE "key" = 'about_intro' AND NOT ("value" ? 'hero');--> statement-breakpoint
UPDATE "settings" SET "value" = '{"logoImageId": null, "icons": null}'::jsonb || "value"
WHERE "key" = 'branding' AND NOT ("value" ? 'logoImageId');
--> statement-breakpoint
-- The banner photo was anchored to its top-right corner in code (hides a watermark); keep that as its focal point.
UPDATE "hero_slides" SET "image_focus_x" = 100, "image_focus_y" = 0 WHERE "variant" = 'banner';
