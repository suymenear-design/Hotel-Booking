-- Create database
CREATE DATABASE exam_db;

USE exam_db;

-- Users table
CREATE TABLE users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100),
    email VARCHAR(100) UNIQUE,
    password VARCHAR(255),
    role VARCHAR(50) DEFAULT 'user',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Rooms table
CREATE TABLE rooms (
    id INT AUTO_INCREMENT PRIMARY KEY,
    room_number VARCHAR(50),
    type VARCHAR(50),
    price DECIMAL(10,2),
    status VARCHAR(50) DEFAULT 'available'
);

-- Bookings table
CREATE TABLE bookings (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT,
    room_id INT,
    check_in DATE,
    check_out DATE,
    FOREIGN KEY (user_id) REFERENCES users(id),
    FOREIGN KEY (room_id) REFERENCES rooms(id)
);

-- Insert sample data
INSERT INTO users (name, email, password)
VALUES ('Admin', 'admin@gmail.com', '123456');

INSERT INTO rooms (room_number, type, price)
VALUES ('A101', 'Single', 25.00),
       ('B202', 'VIP', 80.00);