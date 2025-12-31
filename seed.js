const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Service = require('./src/models/Service');
const connectDB = require('./src/config/db');

dotenv.config();

const seedData = async () => {
    await connectDB();

    // Clear existing
    await Service.deleteMany({});

    // Create a default service
    await Service.create({
        name: "General Consultation",
        description: "A standard check-up with the doctor.",
        price: 50,
        durationMinutes: 30,
        timezone: "UTC",
        operatingHours: {
            start: "09:00",
            end: "17:00"
        }
    });

    console.log("Database Seeded!");
    process.exit();
};

seedData();
