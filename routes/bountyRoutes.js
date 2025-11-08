const express = require('express');
const router = express.Router();

// Import the controller functions
const bountyController = require('../api/bountyController');

// Define the routes
router.get('/bounty', bountyController.getBounty);
router.post('/bounty', bountyController.createBounty);
router.put('/bounty', bountyController.updateBounty);
router.delete('/bounty', bountyController.deleteBounty);

// Export the router
module.exports = router;