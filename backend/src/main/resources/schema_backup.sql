CREATE DATABASE IF NOT EXISTS digital_queue_db;

USE digital_queue_db;

-- ROLES
CREATE TABLE roles(
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    role_name VARCHAR(50) UNIQUE NOT NULL
);

-- USERS
CREATE TABLE users(
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    full_name VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    phone VARCHAR(15),
    role_id BIGINT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT fk_user_role
    FOREIGN KEY(role_id)
    REFERENCES roles(id)
);

-- CENTERS
CREATE TABLE centers(
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    center_name VARCHAR(100),
    center_type VARCHAR(50),
    address VARCHAR(255),
    contact_number VARCHAR(20),
    opening_time TIME,
    closing_time TIME,
    max_tokens_per_day INT,
    status VARCHAR(20)
);

-- APPOINTMENTS
CREATE TABLE appointments(
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    appointment_date DATE,
    appointment_time TIME,
    status VARCHAR(30),

    user_id BIGINT,
    center_id BIGINT,

    FOREIGN KEY(user_id)
    REFERENCES users(id),

    FOREIGN KEY(center_id)
    REFERENCES centers(id)
);

-- QUEUES
CREATE TABLE queues(
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    queue_name VARCHAR(100),
    current_token INT DEFAULT 0,
    status VARCHAR(20),
    center_id BIGINT,

    FOREIGN KEY(center_id)
    REFERENCES centers(id)
);

-- TOKENS
CREATE TABLE tokens(
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    token_number INT,
    queue_position INT,
    estimated_wait_time INT,
    status VARCHAR(20),

    appointment_id BIGINT,

    FOREIGN KEY(appointment_id)
    REFERENCES appointments(id)
);

-- NOTIFICATIONS
CREATE TABLE notifications(
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    title VARCHAR(200),
    message TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    user_id BIGINT,

    FOREIGN KEY(user_id)
    REFERENCES users(id)
);

-- AUDIT LOGS
CREATE TABLE audit_logs(
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    action VARCHAR(255),
    action_time TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    performed_by VARCHAR(100)
);