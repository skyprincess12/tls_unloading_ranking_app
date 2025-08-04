-- Create the locations table
CREATE TABLE IF NOT EXISTS locations (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL UNIQUE,
    region VARCHAR(50) NOT NULL,
    barangay_fee DECIMAL(10,2) DEFAULT 0,
    rental_rate DECIMAL(10,2) DEFAULT 0,
    tls_opn DECIMAL(10,2) DEFAULT 0,
    drivers_hauler DECIMAL(10,2) DEFAULT 0,
    fuel_cons DECIMAL(10,2) DEFAULT 0,
    diesel_price DECIMAL(10,2) DEFAULT 0,
    fuel_cost DECIMAL(10,2) DEFAULT 0,
    ta_inc DECIMAL(10,2) DEFAULT 0,
    lkgtc INTEGER DEFAULT 0,
    total_cost DECIMAL(10,2) DEFAULT 0,
    cost_per_lkg DECIMAL(10,4) DEFAULT 0,
    efficiency_score DECIMAL(10,4) DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create index for faster ranking queries
CREATE INDEX IF NOT EXISTS idx_efficiency_score ON locations(efficiency_score DESC);
CREATE INDEX IF NOT EXISTS idx_region ON locations(region);

-- Create trigger to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = CURRENT_TIMESTAMP;
    RETURN NEW;
END;
$$ language 'plpgsql';

CREATE TRIGGER update_locations_updated_at 
    BEFORE UPDATE ON locations 
    FOR EACH ROW 
    EXECUTE FUNCTION update_updated_at_column();
