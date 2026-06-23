CREATE DATABASE exam_db;
USE exam_db;

CREATE TABLE rooms (
    id INT AUTO_INCREMENT PRIMARY KEY,
    room_name VARCHAR(100),
    price DECIMAL(10,2),
    status VARCHAR(50)
);

INSERT INTO rooms (room_name, price, status)
VALUES
('Room A', 50.00, 'Available'),
('Room B', 80.00, 'Booked');