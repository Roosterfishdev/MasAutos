CREATE TABLE "agencies" (
	"id" varchar PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"user_id" varchar NOT NULL,
	"name" text NOT NULL,
	"logo_url" text,
	"address" text,
	"provincia" text,
	"canton" text,
	"contact_email" text,
	"contact_phone" text,
	"whatsapp" text,
	"website" text,
	"description" text,
	"is_trial_active" boolean DEFAULT true,
	"trial_ends_at" timestamp DEFAULT NOW() + INTERVAL '30 days',
	"created_at" timestamp DEFAULT now()
);
--> statement-breakpoint
CREATE TABLE "cars" (
	"id" varchar PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"user_id" varchar NOT NULL,
	"title" text NOT NULL,
	"make" text NOT NULL,
	"model" text NOT NULL,
	"year" integer NOT NULL,
	"mileage" integer NOT NULL,
	"condition" text NOT NULL,
	"price" numeric(12, 2) NOT NULL,
	"currency" text DEFAULT 'CRC' NOT NULL,
	"description" text,
	"type" text NOT NULL,
	"accepts_trade" boolean DEFAULT false,
	"fuel_type" text NOT NULL,
	"plate_number" text,
	"transmission" text,
	"engine_size" text,
	"number_of_passengers" integer,
	"exterior_color" text,
	"interior_color" text,
	"images" text[] DEFAULT '{}',
	"videos" text[] DEFAULT '{}',
	"features" text[] DEFAULT '{}',
	"status" text DEFAULT 'available' NOT NULL,
	"created_at" timestamp DEFAULT now()
);
--> statement-breakpoint
CREATE TABLE "users" (
	"id" varchar PRIMARY KEY NOT NULL,
	"email" text NOT NULL,
	"role" text NOT NULL,
	"first_name" text,
	"last_name" text,
	"phone" text,
	"created_at" timestamp DEFAULT now(),
	CONSTRAINT "users_email_unique" UNIQUE("email")
);
--> statement-breakpoint
ALTER TABLE "agencies" ADD CONSTRAINT "agencies_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "cars" ADD CONSTRAINT "cars_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("id") ON DELETE no action ON UPDATE no action;