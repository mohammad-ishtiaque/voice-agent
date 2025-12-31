const express = require('express');
const router = express.Router();
const Booking = require('../models/Booking');

// GET /api/bookings - Fetch all bookings (sorted by newest)
router.get('/', async (req, res) => {
    try {
        const bookings = await Booking.find().populate('serviceId').sort({ createdAt: -1 });
        res.json(bookings);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

module.exports = router;
