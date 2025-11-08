const express = require('express');
const router = express.Router();

// Import the controller functions
const userController = require('../api/userController');

// Define the routes
router.get('/user', userController.getUser);
router.post('/user', userController.createUser);
router.put('/user', userController.updateUser);
router.delete('/user', userController.deleteUser);

// Export the router
module.exports = router;