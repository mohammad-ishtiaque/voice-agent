const mongoose = require('mongoose');

const serviceSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        unique: true
    },
    description: String,
    price: Number,
    durationMinutes: {
        type: Number,
        required: true,
        default: 30
    },
    // Edge Case: Different businesses might be in different timezones
    timezone: {
        type: String, 
        default: 'UTC' 
    },
    // Operating Hours (Simplified for MVP: Mon-Fri 9-5)
    operatingHours: {
        start: { type: String, default: "09:00" }, // 24hr format
        end: { type: String, default: "17:00" }
    }
}, {
    timestamps: true
});

module.exports = mongoose.model('Service', serviceSchema);
