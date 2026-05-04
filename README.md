# Computer App: Full-Stack Learning Project

A comprehensive full-stack application built with **Node.js**, **Express**, **MySQL**, and **React**. This project represents my journey in learning how to build and connect all the pieces of a modern web application.

## 🚀 Project Overview
This project is a complete system for managing organizations, users, and vulnerability reports. It features a robust backend API and a dynamic React dashboard that displays real-time data from the database.

## 🛠️ Technologies Used

![HTML5](https://img.shields.io/badge/html5-%23E34F26.svg?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/css3-%231572B6.svg?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/javascript-%23F7DF1E.svg?style=for-the-badge&logo=javascript&logoColor=black)
![Node.js](https://img.shields.io/badge/node.js-6DA55F?style=for-the-badge&logo=node.js&logoColor=white)
![React](https://img.shields.io/badge/react-%2320232a.svg?style=for-the-badge&logo=react&logoColor=%2361DAFB)
![Express.js](https://img.shields.io/badge/express.js-%23404d59.svg?style=for-the-badge&logo=express&logoColor=%2361DAFB)
![MySQL](https://img.shields.io/badge/mysql-%2300f.svg?style=for-the-badge&logo=mysql&logoColor=white)
![Postman](https://img.shields.io/badge/Postman-FF6C37?style=for-the-badge&logo=postman&logoColor=white)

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

## 👥 Use Cases
The platform serves three main types of users:
- **Security Researchers**: Discover vulnerabilities and submit detailed reports to earn rewards.
- **Organizations**: Manage bug bounty programs and track security improvements across their assets.
- **Triage Staff**: Review incoming reports, assess severity, and facilitate communication between researchers and companies.

## 🔄 System Flow
The following diagram describes the lifecycle of a vulnerability report within the system:

```mermaid
sequenceDiagram
    participant R as Researcher
    participant F as React Frontend
    participant B as Node.js Backend
    participant D as MySQL Database
    participant O as Organization

    R->>F: Submits Vulnerability Report
    F->>B: POST /api/report
    B->>D: INSERT INTO vulnerability_report
    D-->>B: Success (Report ID)
    B-->>F: HTTP 201 Created
    F-->>R: "Report Submitted Successfully"
    
    O->>F: Logs in to Dashboard
    F->>B: GET /api/report?id=%
    B->>D: SELECT * FROM vulnerability_report
    D-->>B: Returns Report Data
    B-->>F: Returns JSON Array
    F-->>O: Displays reports on Dashboard
```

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
