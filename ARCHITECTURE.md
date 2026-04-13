# Project Architecture Documentation

This document provides a detailed overview of the project structure for both the Backend and Frontend components of the Corporate Banking System.

## Project Overview
The system follows a typical Parent/Module structure:
- **/backend**: Spring Boot application.
- **/frontend**: React application (Vite-based).
- **/docker-compose.yml**: Orchestrates the DB, Backend, and Frontend (Nginx).

---

## 1. Backend Architecture (Spring Boot)
The backend follows a standard layered architecture for Spring Boot applications.

### Folder Structure: `backend/src/main/java/com/corpbank/system/`

| Folder | Purpose | Key Details |
| :--- | :--- | :--- |
| **`controller/`** | **APIs** | Contains all REST Controllers. This is where the API endpoints (URLs) are defined. |
| **`security/`** | **JWT & Security** | Contains all logic for **JWT Token** generation (`JwtUtils`), validation (`AuthTokenFilter`), and authentication (`UserDetailsServiceImpl`). |
| **`config/`** | **Configuration** | Security settings, CORS, and general Spring Boot configurations. |
| **`service/`** | **Business Logic** | The "brain" of the app. Handles operations like credit scoring, analyst assignment, and validation. |
| **`repository/`** | **DB Access** | Interfaces extending `MongoRepository` for performing CRUD operations on MongoDB. |
| **`model/`** | **Data Models** | MongoDB entities (POJOs) like `User`, `CreditRequest`, and `CorporateClient`. |
| **`dto/`** | **Request/Response** | Data Transfer Objects used to receive data from the frontend and send tailored responses back. |
| **`exception/`** | **Quality** | Global exception handler to return clean error messages to the frontend. |

### Key Logic Locations:
- **JWT Logic**: Located in `com.corpbank.system.security`.
- **API Endpoints**: Located in `com.corpbank.system.controller`.
- **Database Logic**: Located in `com.corpbank.system.repository`.

---

## 2. Frontend Architecture (React)
The frontend uses React with Material UI (MUI) and Redux for state management.

### Folder Structure: `frontend/src/`

| Folder | Purpose | Key Details |
| :--- | :--- | :--- |
| **`App.jsx`** | **Routing** | The **Main Routing** hub. It defines all paths (e.g., `/login`, `/dashboard`) using `react-router-dom`. |
| **`services/`** | **API Calls** | Contains Axios-based service files (like `auth.service.js`, `credit.service.js`) that communicate with the Backend APIs. |
| **`store/`** | **State Management** | Redux Toolkit slices. `authSlice.js` manages the global "logged in" state and stores the **JWT Token**. |
| **`pages/`** | **Full Screens** | Individual screen components like `Login.jsx`, `Dashboard.jsx`, etc. |
| **`components/`** | **UI Reusability** | Small, reusable parts of the UI used across different pages. |
| **`theme/`** | **Styling** | Custom Material UI theme settings (colors, fonts, button styles). |

### Key Logic Locations:
- **Routing**: Defined in `App.jsx`.
- **Frontend APIs**: Defined in `services/` (e.g., `api.js` handles the base URL and JWT interceptors).
- **JWT Storage**: Managed in `store/authSlice.js` and usually stored in `LocalStorage`.

---

## 3. Deployment (Nginx & Docker)
- **`frontend/nginx.conf`**: Configures how the frontend is served in production. It also acts as a **Proxy** to route `/api` requests to the Backend container.
- **`docker-compose.yml`**: Defines the networking so that the `frontend` container can talk to the `backend` container using Docker's internal DNS.
