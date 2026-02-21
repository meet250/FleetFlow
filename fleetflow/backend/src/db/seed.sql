-- ======================
-- Seed Users
-- ======================
INSERT INTO users (name, email, password_hash, role)
VALUES 
('Alice Manager', 'alice.manager@example.com', 'hashedpassword1', 'manager'),
('Bob Dispatcher', 'bob.dispatcher@example.com', 'hashedpassword2', 'dispatcher');

-- ======================
-- Seed Vehicles
-- ======================
INSERT INTO vehicles (name, license_plate, max_capacity_kg, status)
VALUES 
('Truck A', 'ABC123', 1000, 'available'),
('Truck B', 'DEF456', 1500, 'available');

-- ======================
-- Seed Drivers
-- ======================
INSERT INTO drivers (name, license_expiry, status, safety_score)
VALUES 
('John Doe', '2030-12-31', 'available', 100),
('Jane Smith', '2031-06-30', 'available', 95);

-- ======================
-- Seed Trips
-- ======================
INSERT INTO trips (vehicle_id, driver_id, cargo_weight_kg, status, start_odometer, end_odometer)
VALUES
(1, 1, 500, 'draft', 1000, NULL),
(2, 2, 1200, 'draft', 2000, NULL);

-- ======================
-- Seed Maintenance Logs
-- ======================
INSERT INTO maintenance_logs (vehicle_id, description, cost, resolved)
VALUES
(1, 'Oil change', 50, false),
(2, 'Brake check', 150, false);

-- ======================
-- Seed Fuel Logs
-- ======================
INSERT INTO fuel_logs (vehicle_id, trip_id, liters, cost)
VALUES
(1, 1, 50, 100),
(2, 2, 80, 160);