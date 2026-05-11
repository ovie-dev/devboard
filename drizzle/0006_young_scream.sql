CREATE TABLE "authors_type" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"name" text NOT NULL,
	"email" text NOT NULL,
	"password_hash" text NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "authors_type_name_unique" UNIQUE("name"),
	CONSTRAINT "authors_type_email_unique" UNIQUE("email"),
	CONSTRAINT "authors_type_password_hash_unique" UNIQUE("password_hash")
);
--> statement-breakpoint
DROP INDEX "name_idx";--> statement-breakpoint
CREATE INDEX "name_idx" ON "authors_type" USING btree ("name");--> statement-breakpoint
CREATE INDEX "email_idx" ON "authors_type" USING btree ("email");--> statement-breakpoint
CREATE INDEX "created_at_idx" ON "authors_type" USING btree ("created_at");--> statement-breakpoint
CREATE INDEX "name_index" ON "services_type" USING btree ("name");