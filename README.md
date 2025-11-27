# Feedback Management System

Full-stack app with React + Vite frontend and Spring Boot + MySQL backend.

## Prerequisites
- Node.js 18+
- Java 17+
- Maven (wrapper included)
- MySQL server

## Backend setup
1. Create database:
   ```sql
   CREATE DATABASE feedbackdb CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
   ```
2. Update credentials in `feedback-backend/src/main/resources/application.properties`:
   - `spring.datasource.username`
   - `spring.datasource.password`
3. Run backend:
   ```bash
   cd feedback-backend
   ./mvnw spring-boot:run
   # Windows PowerShell: .\mvnw.cmd spring-boot:run
   ```
   Server runs on `http://localhost:8080`.

## Frontend setup
1. Install dependencies and run dev server:
   ```bash
   cd feedback-frontend
   npm install
   npm run dev
   ```
   App on `http://localhost:5173`.

## Features
- Submit feedback with rating, comment, category
- List/filter feedback by product/category
- Analytics endpoints: category counts, average rating per product
- CORS configured for local dev

## API
- POST `/api/feedback`
- GET `/api/feedback?product=...&category=...`
- GET `/api/feedback/analytics/category-count`
- GET `/api/feedback/analytics/avg-rating-by-product`

## Notes
- Adjust `app.cors.allowed-origin` if frontend runs on another URL.
- `spring.jpa.hibernate.ddl-auto=update` is for dev only.

