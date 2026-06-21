# 🚀 Digital Queue Management System

A full-stack web application designed to streamline appointment booking and queue management for high-traffic service centers such as Hospitals, Government Offices, Temples, Banks, Universities, and Public Service Centers.

The system enables users to book appointments and generate queue tokens online, reducing waiting times, overcrowding, and manual queue handling.

---

## 📌 Project Overview

Digital Queue Management System is a role-based queue management platform that allows:

* Users to book appointments and queue tokens online.
* Controllers to manage live queues and process tokens.
* Administrators to manage centers, controllers, users, reports, and analytics.

The platform improves service efficiency, transparency, and user experience by providing real-time queue updates and automated token management.

---

# 🏗️ System Architecture

Frontend (React + Vite)

⬇

REST APIs (Spring Boot)

⬇

Service Layer

⬇

Repository Layer (JPA)

⬇

MySQL Database

---

# 💻 Technology Stack

## Backend

* Java 21
* Spring Boot 3.x
* Spring Security
* JWT Authentication
* Spring Data JPA
* Hibernate
* MySQL
* Maven
* Lombok
* Swagger OpenAPI

## Frontend

* React
* React Router DOM
* Axios
* JavaScript (ES6+)
* HTML5
* CSS3
* Vite
* React Toastify
* React Icons
* Chart.js
* Framer Motion

## Database

* MySQL

## Build Tools

* Maven
* Vite

---

# 👥 User Roles

## 1. Admin

Responsible for overall system management.

### Features

* Manage Users
* Manage Controllers
* Manage Centers
* View System Statistics
* Monitor Live Queues
* Assign Controllers to Centers
* Generate Reports
* View Analytics Dashboard
* Manage Appointments
* View Queue Statistics

---

## 2. Controller

Responsible for handling queues at assigned centers.

### Features

* View Assigned Center
* Manage Queue Operations
* Call Next Token
* Skip Token
* Complete Token
* Monitor Waiting Tokens
* View Queue Status
* Update Queue Progress

---

## 3. User

End user of the system.

### Features

* Register/Login
* Manage Profile
* Book Appointments
* Generate Queue Tokens
* View Queue Position
* Track Appointment Status
* View Token History
* Receive Notifications
* Monitor Live Queue Updates

---

# 🔑 Authentication & Authorization

Implemented using:

* Spring Security
* JWT Token Authentication
* Role-Based Access Control (RBAC)

Supported Roles:

* ADMIN
* CONTROLLER
* USER

Protected API endpoints are accessible only according to user roles.

---

# 📅 Appointment Management

Users can:

* Select Service Center
* Choose Appointment Date
* Select Time Slot
* Submit Appointment Request

Appointment Status:

* PENDING
* APPROVED
* REJECTED
* COMPLETED

---

# 🎟️ Token Management

Users can generate queue tokens.

Features:

* Automatic Token Generation
* Daily Token Sequencing
* Queue Position Tracking
* Estimated Waiting Time
* Live Token Status

Token States:

* WAITING
* CALLED
* COMPLETED
* SKIPPED

---

# 📢 Notification System

Automated notifications are generated for:

* Appointment Booked
* Appointment Approved
* Appointment Rejected
* Token Generated
* Token Called
* Token Skipped
* Token Completed
* Queue Updates

---

# 📊 Dashboard & Analytics

Admin Dashboard displays:

* Total Users
* Total Controllers
* Total Centers
* Total Appointments
* Total Tokens
* Active Queues
* Today's Statistics

Analytics include:

* Queue Statistics
* Peak Service Hours
* Center Performance
* Appointment Trends
* Token Processing Statistics

---

# 🏢 Center Management

Administrators can:

* Create Centers
* Update Center Information
* Delete Centers
* Activate/Deactivate Centers
* Assign Controllers

Examples:

* Hospitals
* Government Offices
* Banks
* Temples
* Universities
* Service Centers

---

# 🔄 Queue Management Workflow

1. User books appointment or token.
2. System generates token number.
3. Token enters waiting queue.
4. Controller calls next token.
5. User receives notification.
6. Service is provided.
7. Token marked as completed.

---

# 📂 Project Structure

## Backend

backend/

├── controller

├── service

├── service/impl

├── repository

├── entity

├── dto

├── security

├── config

├── exception

└── resources

## Frontend

frontend/

├── src

│ ├── components

│ ├── pages

│ │ ├── admin

│ │ ├── controller

│ │ ├── user

│ │ └── auth

│ ├── services

│ ├── routes

│ ├── layouts

│ ├── hooks

│ ├── context

│ ├── styles

│ └── assets

---

# 🔌 REST API Modules

### Authentication

* Register User
* Login User
* JWT Token Generation

### User APIs

* User Profile
* Appointment History
* Token History

### Appointment APIs

* Create Appointment
* Update Appointment
* Approve Appointment
* Reject Appointment

### Token APIs

* Generate Token
* Call Token
* Skip Token
* Complete Token

### Queue APIs

* Live Queue
* Current Queue Status
* Queue Statistics

### Center APIs

* Create Center
* Update Center
* Delete Center
* List Centers

### Notification APIs

* User Notifications
* Queue Alerts

### Dashboard APIs

* Admin Statistics
* Analytics Data

---

# 🚀 Future Enhancements

* QR Code Based Token Verification
* SMS Notifications
* Email Notifications
* Mobile Application
* AI-Based Waiting Time Prediction
* Multi-Center Queue Synchronization
* Online Payments
* Digital Signage Integration
* Real-Time WebSocket Queue Updates

---

# 🎯 Key Benefits

* Reduced Waiting Time
* Improved Queue Transparency
* Better Resource Utilization
* Real-Time Monitoring
* Enhanced User Experience
* Automated Queue Handling
* Scalable Multi-Center Architecture

---

# 👨‍💻 Developed By

Kagitha Thirumalesh

Digital Queue Management System

Using Spring Boot, React, MySQL, JWT Authentication, and Modern Full-Stack Development Practices.
