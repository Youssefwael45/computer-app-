const express = require('express');
const router = express.Router();

// Import the controller functions
const paymentController = require('../api/paymentController');

// Define the routes
router.get('/payment', paymentController.getPayment);
router.post('/payment', paymentController.createPayment);
router.put('/payment', paymentController.updatePayment);
router.delete('/payment', paymentController.deletePayment);

// Export the router
module.exports = router;