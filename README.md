# Computer App: Full-Stack Learning Project

A comprehensive full-stack application built with **Node.js**, **Express**, **MySQL**, and **React**. This project represents my journey in learning how to build and connect all the pieces of a modern web application.

## 🚀 Project Overview
This project is a complete system for managing organizations, users, and vulnerability reports. It features a robust backend API and a dynamic React dashboard that displays real-time data from the database.

## 🛠️ Technologies Used
- **Frontend**: React.js, Axios, React Router, Vanilla CSS.
- **Backend**: Node.js, Express.js.
- **Database**: MySQL.
- **Tools**: Postman (for API testing), npm.

## 🧠 Key Learnings & Features
During the development of this project, I mastered several core concepts:

### 1. Backend API Development (Node.js & Express)
- Built a RESTful API with multiple endpoints.
- Implemented **CRUD** operations:
  - **POST**: Creating new users, programs, and reports.
  - **GET**: Retrieving and filtering data.
  - **PUT**: Updating existing records.
  - **DELETE**: Securely removing data.
- Handled request parameters and body data using Express middleware.

### 2. Database Management (MySQL)
- Designed a complex relational database schema with multiple tables.
- Wrote efficient SQL queries to interact with data.
- Connected Node.js to MySQL using the `mysql` driver.

### 3. API Testing (Postman)
- Used **Postman** extensively to test every route and ensure the backend returns the correct JSON data before connecting it to the frontend.

### 4. Full-Stack Integration
- Connected the React frontend to the Node.js backend using **Axios**.
- Handled **CORS** (Cross-Origin Resource Sharing) to allow the frontend and backend to communicate across different ports.
- Implemented dynamic UI updates based on backend responses.

## ⚙️ How to Setup & Run

### 1. Database Setup
1. Create a database named `cypher` in MySQL.
2. Import the schema file located at `Back-End/models/cypher V1.6.sql`.

### 2. Run the Backend
```bash
cd Back-End
npm start
```

### 3. Run the Frontend
```bash
cd Front-End/my-project
npm start
```

---
*Created by [Youssef Wael](https://github.com/Youssefwael45) as a semester project for Computer Applications in Business.*
