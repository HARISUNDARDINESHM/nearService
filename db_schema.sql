-- =========================
-- DATABASE CREATION
-- =========================
CREATE DATABASE IF NOT EXISTS NearService;
USE NearService;

-- =========================
-- SERVICE DETAILS TABLE
-- =========================
CREATE TABLE IF NOT EXISTS service_details (
    service_id INT AUTO_INCREMENT PRIMARY KEY,
    service_name VARCHAR(100) NOT NULL,
    description TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO service_details (service_name, description) VALUES
('Electrician', 'Electrical wiring and repair services'),
('Plumber', 'Water pipe fitting and leakage repair'),
('Mechanic', 'Two-wheeler and four-wheeler repair'),
('AC Technician', 'Air conditioner installation and service'),
('Carpenter', 'Furniture making and repair');

-- =========================
-- CUSTOMER TABLE
-- =========================
CREATE TABLE IF NOT EXISTS customer (
    customer_id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    phone VARCHAR(15) UNIQUE NOT NULL,
    email VARCHAR(100),
    password VARCHAR(255) NOT NULL,
    city VARCHAR(100),
    area VARCHAR(100),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO customer (name, phone, email, password, city, area) VALUES
('Hari', '9876543210', 'hari@gmail.com', 'pass123', 'Nagercoil', 'Vadasery'),
('Guna', '9876543211', 'guna@gmail.com', 'pass123', 'Nagercoil', 'Kottar'),
('Divya', '9876543212', 'divya@gmail.com', 'pass123', 'Marthandam', 'Pammam'),
('Varsha', '9876543213', 'varsha@gmail.com', 'pass123', 'Nagercoil', 'Asaripallam'),
('Balaji', '9876543214', 'balaji@gmail.com', 'pass123', 'Colachel', 'Beach Road');

-- =========================
-- PROVIDER TABLE
-- =========================
CREATE TABLE IF NOT EXISTS provider (
    provider_id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    phone VARCHAR(15) UNIQUE NOT NULL,
    email VARCHAR(100),
    password VARCHAR(255) NOT NULL,
    service_id INT NOT NULL,
    city VARCHAR(100) NOT NULL,
    area VARCHAR(100) NOT NULL,
    experience INT,
    availability BOOLEAN DEFAULT TRUE,
    rating FLOAT DEFAULT 0,
    verified BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (service_id) REFERENCES service_details(service_id)
);

INSERT INTO provider
(name, phone, email, password, service_id, city, area, experience, availability, rating, verified)
VALUES
('Ramesh Electrician', '9000000001', 'ramesh@gmail.com', 'pass123', 1, 'Nagercoil', 'Vadasery', 5, TRUE, 4.5, TRUE),
('Suresh Plumber', '9000000002', 'suresh@gmail.com', 'pass123', 2, 'Nagercoil', 'Kottar', 7, TRUE, 4.2, TRUE),
('Arun Mechanic', '9000000003', 'arun@gmail.com', 'pass123', 3, 'Marthandam', 'Pammam', 6, TRUE, 4.0, TRUE),
('Kumar AC Tech', '9000000004', 'kumar@gmail.com', 'pass123', 4, 'Nagercoil', 'Asaripallam', 8, FALSE, 4.7, TRUE),
('Mani Carpenter', '9000000005', 'mani@gmail.com', 'pass123', 5, 'Colachel', 'Beach Road', 10, TRUE, 4.8, TRUE);

-- =========================
-- REVIEWS TABLE
-- =========================
CREATE TABLE IF NOT EXISTS reviews (
    review_id INT AUTO_INCREMENT PRIMARY KEY,
    customer_id INT NOT NULL,
    provider_id INT NOT NULL,
    rating INT CHECK (rating BETWEEN 1 AND 5),
    comment TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (customer_id) REFERENCES customer(customer_id) ON DELETE CASCADE,
    FOREIGN KEY (provider_id) REFERENCES provider(provider_id) ON DELETE CASCADE
);

INSERT INTO reviews (customer_id, provider_id, rating, comment) VALUES
(1, 1, 5, 'Very good service and quick response'),
(2, 2, 4, 'Work was neat and professional'),
(3, 3, 4, 'Solved the problem quickly'),
(4, 4, 5, 'Excellent AC service'),
(5, 5, 5, 'Highly skilled carpenter');

-- =========================
-- SERVICE REQUEST TABLE
-- =========================
CREATE TABLE IF NOT EXISTS service_request (
    request_id INT AUTO_INCREMENT PRIMARY KEY,
    customer_id INT NOT NULL,
    provider_id INT NOT NULL,
    service_id INT NOT NULL,
    city VARCHAR(100),
    area VARCHAR(100),
    request_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    status ENUM('Pending','Accepted','Rejected','Completed') DEFAULT 'Pending',
    description TEXT,
    FOREIGN KEY (customer_id) REFERENCES customer(customer_id),
    FOREIGN KEY (provider_id) REFERENCES provider(provider_id),
    FOREIGN KEY (service_id) REFERENCES service_details(service_id)
);

INSERT INTO service_request
(customer_id, provider_id, service_id, city, area, status, description)
VALUES
(1, 1, 1, 'Nagercoil', 'Vadasery', 'Pending', 'Switch board not working'),
(2, 2, 2, 'Nagercoil', 'Kottar', 'Accepted', 'Water leakage in kitchen'),
(3, 3, 3, 'Marthandam', 'Pammam', 'Completed', 'Bike engine issue'),
(4, 4, 4, 'Nagercoil', 'Asaripallam', 'Pending', 'AC not cooling'),
(5, 5, 5, 'Colachel', 'Beach Road', 'Rejected', 'Door repair work');
