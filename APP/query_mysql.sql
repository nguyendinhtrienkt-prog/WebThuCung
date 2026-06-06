-- 1. Tạo database
CREATE DATABASE IF NOT EXISTS webthucung
CHARACTER SET utf8mb4
COLLATE utf8mb4_unicode_ci;

USE webthucung;

-- 2. Tạo các bảng
CREATE TABLE IF NOT EXISTS users (
    id INT PRIMARY KEY AUTO_INCREMENT,
    username VARCHAR(100) NOT NULL UNIQUE,
    email VARCHAR(255) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    role VARCHAR(20) DEFAULT 'user',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS contacts (
    id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(255) NOT NULL,
    phone VARCHAR(50) NOT NULL,
    address VARCHAR(255),
    email VARCHAR(255) NOT NULL,
    title VARCHAR(255),
    message TEXT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS bookings (
    id INT PRIMARY KEY AUTO_INCREMENT,
    username VARCHAR(100),
    service VARCHAR(255) NOT NULL,
    booking_date DATETIME NOT NULL,
    name VARCHAR(255) NOT NULL,
    phone VARCHAR(50) NOT NULL,
    email VARCHAR(255) NOT NULL,
    note TEXT,
    status VARCHAR(50) DEFAULT 'Đang chờ duyệt',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 3. Xử lý tài khoản Admin (xóa cũ để cập nhật mới)
DELETE FROM users WHERE username = 'admin';

INSERT INTO users(username, email, password, role)
VALUES('admin', 'admin@gmail.com', 'admin@123*', 'admin');