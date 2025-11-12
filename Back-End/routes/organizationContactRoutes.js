// /routes/organizationContactRoutes.js
const express = require('express');
const router = express.Router();

// Import the controller functions
const orgContactController = require('../api/organizationContactController');

// Define the routes
router.get('/orgContact', orgContactController.getOrgContact);
router.post('/orgContact', orgContactController.createOrgContact);
router.put('/orgContact', orgContactController.updateOrgContact);
router.delete('/orgContact', orgContactController.deleteOrgContact);

// Export the router
module.exports = router;