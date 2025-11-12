const express = require('express');
const router = express.Router();

// Import the controller functions
const programController = require('../api/programController');

// Define the routes
router.get('/program', programController.getProgram);
router.post('/program', programController.createProgram);
router.put('/program', programController.updateProgram);
router.delete('/program', programController.deleteProgram);

// Export the router
module.exports = router;