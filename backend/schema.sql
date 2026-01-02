

-- Categories table for signage kits
CREATE TABLE IF NOT EXISTS categories (
    id VARCHAR(100) PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    industry VARCHAR(255),
    icon VARCHAR(100),
    description TEXT,
    media JSONB DEFAULT '[]'::jsonb,
    base_price DECIMAL(10, 2) DEFAULT 1400.16,
    premium_surcharge DECIMAL(10, 2) DEFAULT 120.00,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Category signs table for storing signs under each category
CREATE TABLE IF NOT EXISTS category_signs (
    id SERIAL PRIMARY KEY,
    category_id VARCHAR(100) REFERENCES categories(id) ON DELETE CASCADE,
    sign_text TEXT NOT NULL,
    size VARCHAR(50),
    base_price DECIMAL(10, 2) DEFAULT 50.16,
    premium_surcharge DECIMAL(10, 2) DEFAULT 12.00,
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
ALTER TABLE category_signs ADD COLUMN IF NOT EXISTS size VARCHAR(50);
ALTER TABLE category_signs ADD COLUMN IF NOT EXISTS base_price DECIMAL(10, 2) DEFAULT 4199.16;
ALTER TABLE category_signs ADD COLUMN IF NOT EXISTS premium_surcharge DECIMAL(10, 2) DEFAULT 1260.00;
ALTER TABLE category_signs ADD COLUMN IF NOT EXISTS media JSONB DEFAULT '[]'::jsonb;
ALTER TABLE category_signs ADD COLUMN IF NOT EXISTS is_active BOOLEAN DEFAULT TRUE;
ALTER TABLE category_signs ADD COLUMN IF NOT EXISTS updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP;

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
