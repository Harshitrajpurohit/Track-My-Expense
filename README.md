# Track-My-Expense

Track-My-Expense is a full-stack expense and income management platform designed to deliver structured financial visibility through a secure, scalable, and maintainable architecture. The project reflects an end-to-end implementation mindset, covering backend security, API design, data persistence, and frontend state management using modern frameworks and industry-aligned practices.

---

## Overview

The application enables users to track expenses and income in a centralized system with secure authentication and a clean, intuitive interface. It follows a layered architecture to ensure separation of concerns, long-term scalability, and ease of maintenance.

---

## Tech Stack

### Backend
- Java
- Spring Boot
- Spring Security (JWT + OAuth2)
- JPA / Hibernate
- Maven
- MySQL / PostgreSQL (configurable)

### Frontend
- Next.js (App Router)
- React
- Tailwind CSS
- Context API for authentication state management

---

## Architecture
``` 
Frontend (Next.js) 
   ↓ REST APIs 
Backend (Spring Boot) 
   ↓ JPA
Database

```


The system is designed with a service-oriented approach, ensuring clear responsibility boundaries and improved testability.

---

## Project Structure

### Backend
- Controllers for API orchestration
- Services for business logic
- Repositories for database access
- DTOs for request and response abstraction
- JWT-based security filters
- OAuth2 authentication support
- Global exception handling

### Frontend
- Centralized authentication context
- Secure API route handlers
- Reusable UI components
- Dashboard for consolidated financial insights

---

## Features

- User authentication and authorization
- JWT-based secure session management
- Add and manage expenses
- Add and manage income sources
- Categorized financial records
- Dashboard-level aggregation
- RESTful API communication

---

## Security

- Stateless authentication using JWT
- OAuth2 login integration
- Request filtering and token validation
- Secure password handling

---

## Setup and Installation

### Backend Setup

```bash
cd backend
./mvnw clean install
./mvnw spring-boot:run

```
### Frontend Setup
```
cd frontend
npm install
npm run dev
```