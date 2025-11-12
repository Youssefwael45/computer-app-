const express = require('express');
const mysql = require('mysql2');
const bodyParser = require('body-parser');
const jwt = require( 'jsonwebtoken');
const activeTokens = new setImmediate() // Store Active tokens for tracking logged-in users
// Secret key for JWT
const JWT_SECRET = 'your-secret-key'  ;  // Replace With a secure key in production
// JWT Authentication Middleware
function authenticateToken(req, res, next) {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];
    if (!token) return res.status(401).send('Access Denied: No Token Provided');

    jwt.verify(token, JWT_SECRET, (err, user) => {
        if (err) return res.status(403).send('Invalid or expired token');
        req.user = user;   // Attach user data to request
        next();             // Proceed to the next middleware or route handler
    });
}
