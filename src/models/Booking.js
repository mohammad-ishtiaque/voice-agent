const mongoose = require('mongoose');

const bookingSchema = new mongoose.Schema({
    serviceId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Service',
        required: true
    },
    customerName: {
        type: String,
        required: true
    },
    customerPhone: String,
    startTime: {
        type: Date,
        required: true
    },
    endTime: {
        type: Date,
        required: true
    },
    status: {
        type: String,
        enum: ['confirmed', 'cancelled'],
        default: 'confirmed'
    }
}, {
    timestamps: true
});

// Edge Case: Concurrency Protection
// Ensure that for a given Service, no two bookings can overlap
// We create a compound index but full overlap validation needs logic in the controller or a pre-save hook.
// Making startTime unique per service is a simple way to prevent EXACT collision, 
// but we will implement robust overlap checking in the Tool Controller.
bookingSchema.index({ serviceId: 1, startTime: 1 }, { unique: true });

module.exports = mongoose.model('Booking', bookingSchema);
