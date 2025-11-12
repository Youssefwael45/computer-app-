const express = require('express');
const router = express.Router();

// Import the controller functions
const triageController = require('../api/triageController');

// Define the routes
router.get('/triage', triageController.getTriage);
router.post('/triage', triageController.createTriage);
router.put('/triage', triageController.updateTriage);
router.delete('/triage', triageController.deleteTriage);


// Export the router
module.exports = router;