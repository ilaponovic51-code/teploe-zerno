ALTER TABLE cafe_orders ADD COLUMN order_mode TEXT NOT NULL DEFAULT 'takeaway' CHECK (order_mode IN ('takeaway', 'dine-in'));
