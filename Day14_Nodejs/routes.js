const express = require('express');
const router = express.Router();
const movieController = require('./controller');

// GET Data Streaming Endpoint Handlers Mapping
router.get('/movies', movieController.getCatalog);

// POST Data Transaction Intake Endpoints Mapping
router.post('/bookings', movieController.processBooking);

module.exports = router;