
const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();
const bookingRoutes = require('./routes/bookingRoutes');

app.use(cors());
app.use(express.json());
app.use('/api/bookings', bookingRoutes);

// Test backend route
app.get('/', (req, res) => {
    res.send('MakeMyTrip Backend is Running!');
});

// Test Supabase connection
const supabase = require('./config/supabase');

app.get('/test-db', async (req, res) => {
    try {
        const { data, error } = await supabase
            .from('flights')
            .select('*')
            .limit(5);

        if (error) {
            return res.status(500).json({
                success: false,
                message: error.message
            });
        }

        res.json({
            success: true,
            message: 'Supabase connected successfully!',
            data: data
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`MakeMyTrip backend running on port ${PORT}`);
});
