-- ENUMS
CREATE TYPE role_enum AS ENUM ('manager','dispatcher');

CREATE TYPE vehicle_status AS ENUM ('available','on_trip','in_shop','retired');

CREATE TYPE driver_status AS ENUM ('available','on_trip','off_duty','suspended');

CREATE TYPE trip_status AS ENUM ('draft','dispatched','completed','cancelled');

-- USERS
CREATE TABLE users (
  id SERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT UNIQUE NOT NULL,
  password_hash TEXT NOT NULL,
  role role_enum NOT NULL,
  created_at TIMESTAMP DEFAULT now()
);

-- VEHICLES
CREATE TABLE vehicles (
  id SERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  license_plate TEXT UNIQUE NOT NULL,
  max_capacity_kg NUMERIC NOT NULL,
  status vehicle_status DEFAULT 'available',
  created_at TIMESTAMP DEFAULT now()
);

CREATE INDEX idx_vehicle_status ON vehicles(status);

-- DRIVERS
CREATE TABLE drivers (
  id SERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  license_expiry DATE NOT NULL,
  status driver_status DEFAULT 'available',
  safety_score INT DEFAULT 100,
  created_at TIMESTAMP DEFAULT now()
);

CREATE INDEX idx_driver_status ON drivers(status);

-- TRIPS
CREATE TABLE trips (
  id SERIAL PRIMARY KEY,
  vehicle_id INT REFERENCES vehicles(id),
  driver_id INT REFERENCES drivers(id),
  cargo_weight_kg NUMERIC NOT NULL,
  status trip_status DEFAULT 'draft',
  start_odometer NUMERIC,
  end_odometer NUMERIC,
  created_at TIMESTAMP DEFAULT now()
);

CREATE INDEX idx_trip_status ON trips(status);

-- MAINTENANCE
CREATE TABLE maintenance_logs (
  id SERIAL PRIMARY KEY,
  vehicle_id INT REFERENCES vehicles(id),
  description TEXT NOT NULL,
  cost NUMERIC NOT NULL,
  resolved BOOLEAN DEFAULT false,
  created_at TIMESTAMP DEFAULT now()
);

-- FUEL
CREATE TABLE fuel_logs (
  id SERIAL PRIMARY KEY,
  vehicle_id INT REFERENCES vehicles(id),
  trip_id INT REFERENCES trips(id),
  liters NUMERIC NOT NULL,
  cost NUMERIC NOT NULL,
  created_at TIMESTAMP DEFAULT now()
);

CREATE OR REPLACE FUNCTION set_vehicle_in_shop()
RETURNS TRIGGER AS $$
BEGIN
  UPDATE vehicles 
  SET status = 'in_shop'
  WHERE id = NEW.vehicle_id;

  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER maintenance_insert_trigger
AFTER INSERT ON maintenance_logs
FOR EACH ROW
EXECUTE FUNCTION set_vehicle_in_shop();