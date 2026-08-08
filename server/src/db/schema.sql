-- NAMANGAN STEEL Database Schema

CREATE TABLE IF NOT EXISTS products (
  id SERIAL PRIMARY KEY,
  diameter INT NOT NULL,
  weight_per_meter NUMERIC(6,3) NOT NULL,
  price_kg NUMERIC(12,2) NOT NULL,
  available BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS regions (
  id SERIAL PRIMARY KEY,
  name_uz TEXT NOT NULL,
  name_ru TEXT NOT NULL,
  name_en TEXT NOT NULL,
  is_factory BOOLEAN DEFAULT FALSE,
  available BOOLEAN DEFAULT TRUE
);

CREATE TABLE IF NOT EXISTS orders (
  id SERIAL PRIMARY KEY,
  customer_name TEXT NOT NULL,
  phone TEXT NOT NULL,
  region_id INT REFERENCES regions(id),
  product_id INT REFERENCES products(id),
  quantity NUMERIC(12,2),
  unit TEXT DEFAULT 'tonna',
  total_price NUMERIC(14,2),
  status TEXT DEFAULT 'new',  -- new | processing | confirmed | completed | cancelled
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS customers (
  id SERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  phone TEXT NOT NULL,
  region_id INT REFERENCES regions(id),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS reviews (
  id SERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  company TEXT,
  region TEXT,
  rating INT DEFAULT 5,
  text TEXT,
  visible BOOLEAN DEFAULT TRUE
);

CREATE TABLE IF NOT EXISTS certificates (
  id SERIAL PRIMARY KEY,
  title TEXT NOT NULL,
  type TEXT,
  visible BOOLEAN DEFAULT TRUE
);

CREATE TABLE IF NOT EXISTS company_stats (
  id INT PRIMARY KEY DEFAULT 1,
  capacity_tonnes INT DEFAULT 10000,
  clients INT DEFAULT 500,
  years_exp INT DEFAULT 12,
  quality_percent INT DEFAULT 100
);

CREATE TABLE IF NOT EXISTS admins (
  id SERIAL PRIMARY KEY,
  username TEXT UNIQUE NOT NULL,
  password_hash TEXT NOT NULL,
  role TEXT DEFAULT 'admin'
);
