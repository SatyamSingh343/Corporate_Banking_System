# Corporate Banking Client & Credit Management System

A production-ready full-stack application built with Spring Boot (Backend) and React (Frontend).

## Features

- **Role-Based Access**:
  - **Admin**: Manage Users (Activate/Deactivate).
  - **Relationship Manager (RM)**: Onboard Clients, Submit Credit Requests.
  - **Analyst**: Review, Approve/Reject Credit Requests.
- **Authentication**: JWT-based security with Spring Security.
- **Client Management**: Create and View Corporate Clients.
- **Credit Logic**: Request submission and approval workflow.
- **Production Ready**: Dockerized with Nginx.

## Tech Stack

- **Backend**: Java 17, Spring Boot 3, Spring Security, MongoDB.
- **Frontend**: React 18, Vite, Material UI, Redux Toolkit, React Hook Form, Yup.
- **DevOps**: Docker, Docker Compose.

## Setup Instructions

### Prerequisites
- Docker & Docker Compose
- Java 17 (optional, if running locally)
- Node.js 18+ (optional, if running locally)

### Run with Docker (Recommended)
1. Clone the repository.
2. Run `docker-compose up --build`.
   - Backend: `http://localhost:8080`
   - Frontend: `http://localhost:3000` (Served via Nginx)
   - MongoDB: `localhost:27017`

### Run Locally (Dev Mode)
1. **Backend**:
   ```bash
   cd backend
   mvn spring-boot:run
   ```
2. **Frontend**:
   ```bash
   cd frontend
   npm install
   npm run dev
   ```
   - Frontend will run on `http://localhost:5173`.

## Default Users (Seeded on Startup)

| Role | Username | Password |
|------|----------|----------|
| Admin | admin | admin123 |
| RM | rm | rm123 |
| Analyst | analyst | analyst123 |

## API Documentation

The system uses JWT-based authentication. Include the header `Authorization: Bearer <TOKEN>` for all requests except Login.

### 1. Authentication
| Method | Endpoint | Description | Role Required |
| :--- | :--- | :--- | :--- |
| **POST** | `/api/auth/login` | Login to get JWT Token | Public |
| **POST** | `/api/auth/register` | Create a new user account | **ADMIN** |

### 2. User Management
| Method | Endpoint | Description | Role Required |
| :--- | :--- | :--- | :--- |
| **GET** | `/api/users/me` | Get current user's details | Any |
| **GET** | `/api/admin/users` | List all system users | **ADMIN** |
| **PUT** | `/api/admin/users/{id}/status?active=true` | Activate/Deactivate a user | **ADMIN** |

### 3. Client Management
| Method | Endpoint | Description | Role Required |
| :--- | :--- | :--- | :--- |
| **POST** | `/api/rm/clients` | Onboard a new corporate client | **RM** |
| **GET** | `/api/clients` | List clients (contextual) | **Any** |
| **GET** | `/api/clients/{id}` | Get specific client details | **RM / Analyst** |
| **PUT** | `/api/rm/clients/{id}` | Update client information | **RM** |
| **GET** | `/api/rm/clients/search?query=name` | Search clients by name | **RM** |

### 4. Credit Request Workflow
| Method | Endpoint | Description | Role Required |
| :--- | :--- | :--- | :--- |
| **POST** | `/api/credit-requests` | Submit a new credit application | **RM** |
| **GET** | `/api/credit-requests` | View requests (contextual) | **Any** |
| **GET** | `/api/credit-requests/{id}` | View credit request details | **Any** |
| **PUT** | `/api/credit-requests/{id}` | Review/Approve/Reject request | **ANALYST** |
