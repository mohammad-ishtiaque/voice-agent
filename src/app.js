const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const connectDB = require('./config/db');
const vapiRoutes = require('./routes/vapiRoutes');

dotenv.config();

// Connect to Database
connectDB();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/vapi', vapiRoutes);
app.use('/api/bookings', require('./routes/bookingRoutes'));

// Serve Frontend Dashboard
app.use(express.static('public'));


// Health Check
app.get('/', (req, res) => {
    res.send('AI Booking Agent Backend is Running 🤖');
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
