const express = require('express');
const router = express.Router();

// Import the controller functions
const searchController = require('../api/searchController');

// Define the search route
router.get('/search', searchController.generalSearch);

// Export the router
module.exports = router;