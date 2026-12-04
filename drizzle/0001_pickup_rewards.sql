ALTER TABLE cafe_orders ADD COLUMN pickup_at TEXT;
--> statement-breakpoint
ALTER TABLE cafe_orders ADD COLUMN status TEXT NOT NULL DEFAULT 'new';
--> statement-breakpoint
ALTER TABLE cafe_orders ADD COLUMN phone TEXT;
--> statement-breakpoint
CREATE TABLE cafe_sessions (handle TEXT PRIMARY KEY NOT NULL, phone TEXT NOT NULL, expires_at TEXT NOT NULL);
--> statement-breakpoint
CREATE INDEX cafe_orders_phone_status ON cafe_orders(phone, status);