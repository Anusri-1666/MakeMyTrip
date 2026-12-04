
const supabase = require('../config/supabase');

// Create a new booking
const createBooking = async (req, res) => {
    try {
        const {
            customer_name,
            email,
            booking_date,
            travellers,
            item_title,
            item_details,
            price
        } = req.body;

        if (!customer_name || !email || !booking_date ||
            !travellers || !item_title || price === undefined) {
            return res.status(400).json({
                success: false,
                message: 'Please provide all required booking details.'
            });
        }

        const { data, error } = await supabase
            .from('bookings')
            .insert([{
                customer_name,
                email,
                booking_date,
                travellers,
                item_title,
                item_details,
                price,
                status: 'Pending'
            }])
            .select();

        if (error) {
            return res.status(500).json({
                success: false,
                message: error.message
            });
        }

        res.status(201).json({
            success: true,
            message: 'Booking created successfully!',
            data: data[0]
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// Get all bookings
const getBookings = async (req, res) => {
    try {
        const { data, error } = await supabase
            .from('bookings')
            .select('*')
            .order('created_at', { ascending: false });

        if (error) {
            return res.status(500).json({
                success: false,
                message: error.message
            });
        }

        res.status(200).json({
            success: true,
            data: data
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

module.exports = {
    createBooking,
    getBookings
};
