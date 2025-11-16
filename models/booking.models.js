const mongoose = require("mongoose");

const BookingSchema = new mongoose.Schema({
    
    name: { 
        type: String, 
        required: [true, "Name is required for booking."] 
    },
    email: { 
        type: String, 
        required: [true, "Email is required for booking."],
        match: [/.+@.+\..+/, "Must use a valid email address"]
    },

    checkIn: { 
        type: Date, 
        required: [true, "Check-in date is required."] 
    },
    checkOut: { 
        type: Date, 
        required: [true, "Check-out date is required."] 
    },
    guests: { 
        type: Number, 
        required: [true, "Number of guests is required."],
        min: [1, "Must have at least one guest."]
    },
    roomType: { 
        type: String, 
        required: [true, "Room type is required."],
        enum: [
            "Luxury Cabin (2 Guests)", 
            "Premium Suite (4 Guests)", 
            "Family Villa (6 Guests)",
            "Honeymoon Suite (2 Guests)", 
            "Forest Tent (4 Guests)"
        ]
    },
    
    resort: { 
        type: String, 
        default: "Whispering Pines Retreat",
        required: true 
    },
    status: { 
        type: String, 
        default: "Pending", 
        required: true,
        enum: ["Pending", "Confirmed", "Cancelled"]
    },
    bookedByUserId: { 
        type: String, 
        required: [true, "User ID is required for tracking."] 
    },
    
}, {
    timestamps: true 
});

const Booking = mongoose.model("Booking", BookingSchema);
module.exports = Booking;