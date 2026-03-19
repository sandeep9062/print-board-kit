

-- Categories table for signage kits
CREATE TABLE IF NOT EXISTS categories (
    id VARCHAR(100) PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    industry VARCHAR(255),
    icon VARCHAR(100),
    description TEXT,
    media JSONB DEFAULT '[]'::jsonb,
    stickerkit_price DECIMAL(10, 2) DEFAULT 1400.16,
    standardkit_price DECIMAL(10, 2) DEFAULT 1680.19,
    premiumkit_price DECIMAL(10, 2) DEFAULT 1932.22,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Category signs table for storing signs under each category
CREATE TABLE IF NOT EXISTS category_signs (
    id SERIAL PRIMARY KEY,
    category_id VARCHAR(100) REFERENCES categories(id) ON DELETE CASCADE,
    sign_text TEXT NOT NULL,
    stickerkit_price DECIMAL(10, 2) DEFAULT 50.16,
    standardkit_price DECIMAL(10, 2) DEFAULT 60.19,
    premiumkit_price DECIMAL(10, 2) DEFAULT 69.22,
    media JSONB DEFAULT '[]'::jsonb,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Addons table for dashboard inventory management
CREATE TABLE IF NOT EXISTS addons (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    price DECIMAL(10, 2) NOT NULL,
    stock INTEGER NOT NULL DEFAULT 0,
    type VARCHAR(50) NOT NULL CHECK (type IN ('universal', 'bump')),
    stockStatus VARCHAR(20) DEFAULT 'in_stock' CHECK (stockStatus IN ('in_stock', 'medium', 'low_stock')),
    isActive BOOLEAN DEFAULT TRUE,
    media JSONB DEFAULT '[]'::jsonb,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Orders table for storing customer orders
CREATE TABLE IF NOT EXISTS orders (
    id SERIAL PRIMARY KEY,
    customer_name VARCHAR(255) NOT NULL,
    customer_email VARCHAR(255) NOT NULL,
    phone VARCHAR(20),
    address TEXT,
    city VARCHAR(100),
    pincode VARCHAR(10),
    total_amount DECIMAL(10, 2) NOT NULL,
    status VARCHAR(50) DEFAULT 'pending' CHECK (status IN ('pending', 'completed', 'cancelled', 'refunded')),
    order_status VARCHAR(50) DEFAULT 'Pending' CHECK (order_status IN ('Pending', 'In-Progress', 'Shipped', 'Delivered')),
    order_data JSONB DEFAULT '{}'::jsonb,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Payments table for storing payment information
CREATE TABLE IF NOT EXISTS payments (
    id SERIAL PRIMARY KEY,
    order_id INTEGER REFERENCES orders(id) ON DELETE CASCADE,
    razorpay_order_id VARCHAR(255),
    razorpay_payment_id VARCHAR(255),
    razorpay_signature VARCHAR(500),
    amount DECIMAL(10, 2) NOT NULL,
    payment_status VARCHAR(50) DEFAULT 'initiated' CHECK (payment_status IN ('initiated', 'success', 'failed', 'cancelled')),
    payment_method VARCHAR(50) DEFAULT 'razorpay',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Insert some sample category data
INSERT INTO categories (id, name, industry, icon, description, media) VALUES
('restaurant', 'Restaurant Kit', 'Restaurant', 'restaurant', 'Restaurant signage kit', '[{"type": "image", "url": "/placeholder.svg"}]'),
('retail', 'Retail Kit', 'Retail', 'retail', 'Retail signage kit', '[{"type": "image", "url": "/placeholder.svg"}]'),
('office', 'Office Kit', 'Office', 'office', 'Office signage kit', '[{"type": "image", "url": "/placeholder.svg"}]'),
('medical', 'Medical Kit', 'Medical', 'medical', 'Medical signage kit', '[{"type": "image", "url": "/placeholder.svg"}]')
ON CONFLICT (id) DO NOTHING;

-- Insert some sample category signs
INSERT INTO category_signs (category_id, sign_text) VALUES
('restaurant', 'Open'),
('restaurant', 'Closed'),
('restaurant', 'Please Wait to be Seated'),
('retail', 'Sale'),
('retail', 'Open'),
('retail', 'Closed'),
('office', 'Meeting in Progress'),
('office', 'Open'),
('office', 'Closed'),
('medical', 'Doctor In'),
('medical', 'Doctor Out'),
('medical', 'Appointment Only')
ON CONFLICT DO NOTHING;

-- Insert some sample addon data
INSERT INTO addons (name, price, stock, type) VALUES
('Mounting Strips', 419.16, 250, 'universal'),
('Wall Anchors', 335.16, 180, 'universal'),
('Magnetic Strips', 503.16, 120, 'universal'),
('Heavy Duty Mounts', 671.16, 95, 'universal'),
('Suction Cups', 251.16, 300, 'universal'),
('Heavy Duty Tape', 587.16, 200, 'bump'),
('Extra Door Hangers', 755.16, 150, 'bump')
ON CONFLICT (id) DO NOTHING;

-- Create updated_at trigger function
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = CURRENT_TIMESTAMP;
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Add media column to addons if it doesn't exist
ALTER TABLE addons ADD COLUMN IF NOT EXISTS media JSONB DEFAULT '[]'::jsonb;

-- Add stockStatus column to addons if it doesn't exist
ALTER TABLE addons ADD COLUMN IF NOT EXISTS stockStatus VARCHAR(20) DEFAULT 'in_stock' CHECK (stockStatus IN ('in_stock', 'medium', 'low_stock'));

-- Add new columns to category_signs if they don't exist
ALTER TABLE category_signs ADD COLUMN IF NOT EXISTS stickerkit_price DECIMAL(10, 2) DEFAULT 50.16;
ALTER TABLE category_signs ADD COLUMN IF NOT EXISTS standardkit_price DECIMAL(10, 2) DEFAULT 60.19;
ALTER TABLE category_signs ADD COLUMN IF NOT EXISTS premiumkit_price DECIMAL(10, 2) DEFAULT 69.22;
ALTER TABLE category_signs ADD COLUMN IF NOT EXISTS media JSONB DEFAULT '[]'::jsonb;
ALTER TABLE category_signs ADD COLUMN IF NOT EXISTS is_active BOOLEAN DEFAULT TRUE;
ALTER TABLE category_signs ADD COLUMN IF NOT EXISTS updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP;

-- Add new price columns to categories if they don't exist
ALTER TABLE categories ADD COLUMN IF NOT EXISTS stickerkit_price DECIMAL(10, 2) DEFAULT 1400.16;
ALTER TABLE categories ADD COLUMN IF NOT EXISTS standardkit_price DECIMAL(10, 2) DEFAULT 1680.19;
ALTER TABLE categories ADD COLUMN IF NOT EXISTS premiumkit_price DECIMAL(10, 2) DEFAULT 1932.22;

-- Add updated_at column to orders if it doesn't exist
ALTER TABLE orders ADD COLUMN IF NOT EXISTS updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP;

-- Add order_status column to orders if it doesn't exist
ALTER TABLE orders ADD COLUMN IF NOT EXISTS order_status VARCHAR(50) DEFAULT 'Pending' CHECK (order_status IN ('Pending', 'In-Progress', 'Shipped', 'Delivered'));

-- Create updated_at triggers for tables that have updated_at column
DROP TRIGGER IF EXISTS update_addons_updated_at ON addons;
CREATE TRIGGER update_addons_updated_at BEFORE UPDATE ON addons
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

DROP TRIGGER IF EXISTS update_categories_updated_at ON categories;
CREATE TRIGGER update_categories_updated_at BEFORE UPDATE ON categories
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

DROP TRIGGER IF EXISTS update_category_signs_updated_at ON category_signs;
CREATE TRIGGER update_category_signs_updated_at BEFORE UPDATE ON category_signs
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

DROP TRIGGER IF EXISTS update_orders_updated_at ON orders;
CREATE TRIGGER update_orders_updated_at BEFORE UPDATE ON orders
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

DROP TRIGGER IF EXISTS update_payments_updated_at ON payments;
CREATE TRIGGER update_payments_updated_at BEFORE UPDATE ON payments
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Drop deprecated columns (migration for existing databases)
ALTER TABLE categories DROP COLUMN IF EXISTS base_price;
ALTER TABLE categories DROP COLUMN IF EXISTS premium_surcharge;
ALTER TABLE category_signs DROP COLUMN IF EXISTS base_price;
ALTER TABLE category_signs DROP COLUMN IF EXISTS premium_surcharge;

-- Add missing columns to user table for Better Auth
ALTER TABLE "user" ADD COLUMN IF NOT EXISTS phone TEXT;
ALTER TABLE "user" ADD COLUMN IF NOT EXISTS address TEXT;
ALTER TABLE "user" ADD COLUMN IF NOT EXISTS city TEXT;
ALTER TABLE "user" ADD COLUMN IF NOT EXISTS pincode TEXT;




CREATE TABLE "user" (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    email TEXT NOT NULL UNIQUE,
    email_verified BOOLEAN NOT NULL DEFAULT FALSE,
    image TEXT,
    phone TEXT,
    address TEXT,
    city TEXT,
    pincode TEXT,
    created_at TIMESTAMP NOT NULL,
    updated_at TIMESTAMP NOT NULL
);

CREATE TABLE session (
    id TEXT PRIMARY KEY,
    expires_at TIMESTAMP NOT NULL,
    token TEXT NOT NULL UNIQUE,
    created_at TIMESTAMP NOT NULL,
    updated_at TIMESTAMP NOT NULL,
    ip_address TEXT,
    user_agent TEXT,
    user_id TEXT NOT NULL REFERENCES "user"(id) ON DELETE CASCADE
);

CREATE TABLE account (
    id TEXT PRIMARY KEY,
    account_id TEXT NOT NULL,
    provider_id TEXT NOT NULL,
    user_id TEXT NOT NULL REFERENCES "user"(id) ON DELETE CASCADE,
    access_token TEXT,
    refresh_token TEXT,
    id_token TEXT,
    access_token_expires_at TIMESTAMP,
    refresh_token_expires_at TIMESTAMP,
    scope TEXT,
    password TEXT,
    created_at TIMESTAMP NOT NULL,
    updated_at TIMESTAMP NOT NULL
);

CREATE TABLE verification (
    id TEXT PRIMARY KEY,
    identifier TEXT NOT NULL,
    value TEXT NOT NULL,
    expires_at TIMESTAMP NOT NULL,
    created_at TIMESTAMP,
    updated_at TIMESTAMP
);
