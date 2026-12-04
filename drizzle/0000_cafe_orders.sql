CREATE TABLE cafe_orders (
  id TEXT PRIMARY KEY NOT NULL,
  contents TEXT NOT NULL,
  total_rub INTEGER NOT NULL CHECK (total_rub >= 0),
  created_at TEXT NOT NULL
);
