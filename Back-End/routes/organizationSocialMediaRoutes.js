// /routes/organizationSocialMediaRoutes.js
const express = require('express');
const router = express.Router();

// Import the controller functions
const orgSocialMediaController = require('../api/organizationSocialMediaController');

// Define the routes
router.get('/orgSocialMedia', orgSocialMediaController.getOrgSocialMedia);
router.post('/orgSocialMedia', orgSocialMediaController.createOrgSocialMedia);
router.put('/orgSocialMedia', orgSocialMediaController.updateOrgSocialMedia);
router.delete('/orgSocialMedia', orgSocialMediaController.deleteOrgSocialMedia);

// Export the router
module.exports = router;