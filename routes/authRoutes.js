const express = require('express');
const router = express.Router();

// Import the controller functions
const authController = require('../api/authController');

// Define the login route
router.get('/login', authController.login);

// Export the router
module.exports = router;