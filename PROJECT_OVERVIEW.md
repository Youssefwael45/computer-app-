# Cypher Project: Full-Stack Overview

> **💡 TIP:** To view this file professionally in VS Code, press **`Ctrl + Shift + V`** to open the Preview.


This document explains how the **Cypher** project is structured and how the React frontend communicates with the Node.js/Express backend.

---

## 1. High-Level Architecture
The project follows a **Client-Server Architecture**:
- **Frontend (Client)**: Built with **React**. It's the user interface you see in the browser.
- **Backend (Server)**: Built with **Node.js** and **Express**. it handles logic, security, and database operations.
- **Database**: **MySQL** is used to store all user, organization, and vulnerability data.
  - **Host**: `localhost`
  - **Database Name**: `cypher`
  - **User**: `root`
  - **Password**: (Empty by default)

---

## 2. Database Setup

To get the backend working, you need to import the database schema:
1. Open **phpMyAdmin** or your MySQL terminal.
2. Create a new database named `cypher`.
3. Import the file located at:
   `Back-End/models/cypher V1.6.sql`
4. Make sure your MySQL service is running on port **3306**.

---

## 2. Project Directory Structure

### 📂 Back-End
This is where the API lives.
- **`oop_server.js`**: The main entry point. It starts the server and listens on port 3000.
- **`app.js`**: Configures Express middleware (like JSON parsing and CORS) and connects all routes.
- **`db.js`**: Handles the connection to your MySQL database.
- **`routes/`**: Defines the URL endpoints (e.g., `/api/user`, `/api/bounty`).
- **`api/` (Controllers)**: Contains the actual logic for each endpoint (SQL queries, data processing).

### 📂 Front-End/my-project
This is the React application.
- **`src/App.js`**: The heart of the frontend. It defines the **Routes** (which page shows up for which URL).
- **`src/pages/`**: Individual screens (Dashboard, Users, Organizations, etc.).
- **`src/components/`**: Reusable UI elements like the Sidebar or Layout.
- **`src/assets/`**: CSS files and styling.

---

## 3. How React Connects to the Backend

### A. The Request (Frontend -> Backend)
React uses a library called **Axios** to send HTTP requests to the backend.
Example from `Dashboard.js`:
```javascript
// Sending a GET request to the backend to get all users
axios.get("http://localhost:3000/api/user?id=%")
  .then(response => {
    // 'response.data' contains the list of users from the database
    console.log(response.data);
  });
```

### B. The Response (Backend -> Frontend)
1. The **Route** in the backend receives the request:
   `router.get('/user', userController.getUser);`
2. The **Controller** executes a SQL query:
   `SELECT * FROM user WHERE user_id LIKE ?`
3. The results are sent back as **JSON**:
   `res.json(result);`
4. React receives this JSON, updates its **State**, and re-renders the UI to show the data.

---

## 4. Key Technologies & Patterns

### React Router
In `App.js`, we use `BrowserRouter` and `Routes` to manage navigation without refreshing the page.
```javascript
<Route path="/users" element={<Users />} />
```

### CORS (Cross-Origin Resource Sharing)
Since the Frontend runs on port **3001** and the Backend on port **3000**, the browser normally blocks them from talking. We fix this in `Back-End/app.js` using the `cors` middleware:
```javascript
app.use(cors({
    origin: "http://localhost:3001",
    methods: "GET,POST,PUT,DELETE"
}));
```

### State Management (`useState` & `useEffect`)
- **`useState`**: Stores data (like a list of users) so React can display it.
- **`useEffect`**: Automatically triggers the API call when a page is loaded.

---

## 5. How to Run the Project

1. **Start the Backend**:
   - Open a terminal.
   - Go to the `Back-End` folder.
   - Run: `npm start` (Runs `nodemon oop_server.js`).

2. **Start the Frontend**:
   - Open a *second* terminal.
   - Go to `Front-End/my-project`.
   - Run: `npm start`.

3. **Open Browser**:
   - Visit `http://localhost:3001`.

---

## 6. Summary of Data Flow
1. **User Action**: Click "View Users".
2. **React**: Triggers `useEffect` -> Axios calls `GET /api/user`.
3. **Express**: Receives request -> Calls SQL query -> Gets data from MySQL.
4. **Express**: Sends data back as JSON.
5. **React**: Receives JSON -> Updates `users` state -> Screen displays the table.

---

## 7. Troubleshooting "Eroros" (Common Fixes)

- **404 Not Found**: Check the casing of your URLs. React is case-sensitive. Use `/api/report` instead of `/api/Report`.
- **Database Connection Error**: Ensure MySQL is running. If you changed your MySQL password, update it in `Back-End/db.js`.
- **Frontend not loading data**: Check if the Backend is running. Open your browser console (F12) to see if there are any CORS or connection refused errors.
- **"ID not found"**: When testing the dashboard, we use `?id=%` to fetch all records. Make sure the database has at least one record in each table.
