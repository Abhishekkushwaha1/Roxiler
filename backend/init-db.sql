-- Create database for Store Rating System
CREATE DATABASE IF NOT EXISTS store_rating_db 
CHARACTER SET utf8mb4 
COLLATE utf8mb4_unicode_ci;

USE store_rating_db;

-- Create users table
CREATE TABLE IF NOT EXISTS users (
  id CHAR(36) PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  address VARCHAR(400),
  role ENUM('admin', 'user', 'store_owner') DEFAULT 'user',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Create stores table
CREATE TABLE IF NOT EXISTS stores (
  id CHAR(36) PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  address VARCHAR(400) NOT NULL,
  owner_id CHAR(36) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (owner_id) REFERENCES users(id) ON DELETE CASCADE
);

-- Create ratings table
CREATE TABLE IF NOT EXISTS ratings (
  id CHAR(36) PRIMARY KEY,
  user_id CHAR(36) NOT NULL,
  store_id CHAR(36) NOT NULL,
  rating INT CHECK (rating >= 1 AND rating <= 5),
  review TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  UNIQUE KEY unique_user_store (user_id, store_id),
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  FOREIGN KEY (store_id) REFERENCES stores(id) ON DELETE CASCADE
);

-- Seed initial data
-- Admin user
INSERT INTO users (id, name, email, password, address, role) VALUES 
('123e4567-e89b-12d3-a456-426614174000', 'Admin User', 'admin@example.com', '$2a$10$YourHashedPasswordHere', '123 Admin St', 'admin');

-- Regular users
INSERT INTO users (id, name, email, password, address, role) VALUES 
('223e4567-e89b-12d3-a456-426614174001', 'John Doe', 'user@example.com', '$2a$10$YourHashedPasswordHere', '456 User Ave', 'user'),
('323e4567-e89b-12d3-a456-426614174002', 'Jane Smith', 'jane@example.com', '$2a$10$YourHashedPasswordHere', '789 Jane Ln', 'user');

-- Store owners
INSERT INTO users (id, name, email, password, address, role) VALUES 
('423e4567-e89b-12d3-a456-426614174003', 'Owner One', 'owner1@example.com', '$2a$10$YourHashedPasswordHere', '321 Store Rd', 'store_owner'),
('523e4567-e89b-12d3-a456-426614174004', 'Owner Two', 'owner2@example.com', '$2a$10$YourHashedPasswordHere', '654 Shop Way', 'store_owner');

-- Stores
INSERT INTO stores (id, name, address, owner_id) VALUES 
('623e4567-e89b-12d3-a456-426614174005', 'Best Store', '111 Main Street', '423e4567-e89b-12d3-a456-426614174003'),
('723e4567-e89b-12d3-a456-426614174006', 'Great Shop', '222 Market Ave', '523e4567-e89b-12d3-a456-426614174004');

-- Ratings
INSERT INTO ratings (id, user_id, store_id, rating, review) VALUES 
('823e4567-e89b-12d3-a456-426614174007', '223e4567-e89b-12d3-a456-426614174001', '623e4567-e89b-12d3-a456-426614174005', 5, 'Excellent service!'),
('923e4567-e89b-12d3-a456-426614174008', '323e4567-e89b-12d3-a456-426614174002', '723e4567-e89b-12d3-a456-426614174006', 4, 'Very good!');

SELECT 'Database initialized successfully!' as status;
