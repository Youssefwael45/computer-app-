# Full-Stack Development Study Guide

> **💡 TIP:** To view this file professionally in VS Code, press **`Ctrl + Shift + V`** to open the Preview.

### Computer App (Node.js & React) Project

---

## 1. Frontend Development (The "Face")
The frontend is everything the user sees and interacts with in the browser.

### HTML5 (Structure)
- Provides the skeleton of the page using tags like `<div>`, `<h1>`, and `<table>`.

### CSS3 (Style)
- Responsible for colors, fonts, layouts, and animations.
- In this project, we used **Vanilla CSS** to create a custom dashboard design.

### JavaScript (Logic)
- The programming language that makes the page interactive.
- Handles button clicks, form submissions, and data processing.

### React (The Framework)
- A JavaScript library for building user interfaces.
- **Components**: Reusable pieces of the UI (like Sidebar or Button).
- **Hooks (useState/useEffect)**: Used to manage data and trigger API calls.
- **React Router**: Handles navigation between pages without refreshing.

---

## 2. Backend Development (The "Brain")
The backend handles the logic, security, and database storage.

### Node.js (The Runtime)
- Allows JavaScript to run on the server (outside the browser).

### Express.js (The Web Framework)
- A framework for building **APIs** quickly.
- **Routes**: URL paths like `/api/user` that the frontend calls.
- **Controllers**: The logic that runs when a route is called (e.g., fetching from DB).

### MySQL (The Database)
- A relational database that stores data in tables (rows and columns).
- We used **SQL** queries like `SELECT`, `INSERT`, `UPDATE`, and `DELETE`.

---

## 3. Connecting the Pieces

### RESTful API
- A standard way for the Frontend and Backend to talk.
- **GET**: Fetch data from the server.
- **POST**: Send new data to the server (e.g., Create User).
- **PUT**: Update existing data.
- **DELETE**: Remove data.

### Axios (The Bridge)
- A library used by React to send requests to the Express server.
- Example: `axios.get('http://localhost:3000/api/user')`.

### Postman (The Tester)
- A tool used to test backend endpoints independently before the frontend is ready.

---

## 💡 Summary of Data Flow
1. **User clicks a button** in React (Frontend).
2. **Axios** sends a request to the Express server (Backend).
3. **Express** runs a SQL query to get data from **MySQL**.
4. **Express** sends the data back to React as **JSON**.
5. **React** updates the screen to show the new data.

---
*Created for Youssef Wael's Semester Project*
