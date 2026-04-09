-- Insert sample users
INSERT INTO users (username, email, password, role, created_at) VALUES
('admin', 'admin@plantcare.com', '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2uheWG/igi.', 'ADMIN', CURRENT_TIMESTAMP),
('specialist', 'specialist@plantcare.com', '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2uheWG/igi.', 'SPECIALIST', CURRENT_TIMESTAMP),
('premium', 'premium@plantcare.com', '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2uheWG/igi.', 'PREMIUM', CURRENT_TIMESTAMP),
('user', 'user@plantcare.com', '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2uheWG/igi.', 'STANDARD', CURRENT_TIMESTAMP);

-- Insert sample plants
INSERT INTO plants (name, species, location, notes, health_status, plant_type, watering_frequency, care_instructions, created_at, user_id) VALUES
('Monstera Deliciosa', 'Monstera deliciosa', 'Living Room', 'Loves bright indirect light', 'GOOD', 'INDOOR', 7, 'Water when top soil is dry. Provide bright indirect light.', CURRENT_TIMESTAMP, 4),
('Snake Plant', 'Sansevieria trifasciata', 'Bedroom', 'Very low maintenance', 'EXCELLENT', 'INDOOR', 14, 'Water sparingly. Tolerates low light conditions.', CURRENT_TIMESTAMP, 4),
('Fiddle Leaf Fig', 'Ficus lyrata', 'Office', 'Needs consistent watering', 'FAIR', 'INDOOR', 5, 'Keep soil consistently moist but not waterlogged. Bright indirect light.', CURRENT_TIMESTAMP, 3),
('Basil Herb', 'Ocimum basilicum', 'Kitchen Window', 'Great for cooking', 'GOOD', 'HERB', 3, 'Water frequently, harvest regularly to encourage growth.', CURRENT_TIMESTAMP, 4),
('Jade Plant', 'Crassula ovata', 'Desk', 'Lucky plant', 'EXCELLENT', 'SUCCULENT', 10, 'Water deeply but infrequently. Bright light preferred.', CURRENT_TIMESTAMP, 3);

-- Insert sample care tasks
INSERT INTO care_tasks (task_type, description, scheduled_date, status, created_at, plant_id) VALUES
('Watering', 'Weekly watering session', DATEADD('DAY', 2, CURRENT_TIMESTAMP), 'PENDING', CURRENT_TIMESTAMP, 1),
('Fertilizing', 'Monthly fertilizer application', DATEADD('DAY', 7, CURRENT_TIMESTAMP), 'PENDING', CURRENT_TIMESTAMP, 1),
('Pruning', 'Remove dead leaves', DATEADD('DAY', -1, CURRENT_TIMESTAMP), 'PENDING', CURRENT_TIMESTAMP, 2),
('Health Check', 'Check for pests and diseases', DATEADD('DAY', 1, CURRENT_TIMESTAMP), 'PENDING', CURRENT_TIMESTAMP, 3);