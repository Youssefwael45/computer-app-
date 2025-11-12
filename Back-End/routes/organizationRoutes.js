const express = require('express');
const router = express.Router();

// Import the controller functions
const organizationController = require('../api/organizationController');

// Define the routes
router.get('/organization', organizationController.getorganization);
router.post('/organization', organizationController.createorganization);
router.put('/organization', organizationController.updateorganization);
router.delete('/organization', organizationController.deleteorganization);

// Export the router
module.exports = router;