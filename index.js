const express = require("express");
const app = express();
const cors = require("cors");
const fs = require("fs");
const mongoose = require("mongoose"); 

const Booking=require("./models/booking.models")

const PORT = 4000;

const { initializeDatabase } = require("./db/db.connect");


const corsOptions = {
  origin: "*",
  credentials: true,
  optionSuccessStatus: 200,
};
app.use(cors(corsOptions));
app.use(express.json());

initializeDatabase().then(() => {
  app.listen(PORT, () => {
    console.log(` Server started on port ${PORT}`);
    console.log(`Backend API running at http://localhost:${PORT}`);
  });
});

async function seedData() {
  try {
    console.log("--- Starting Data Seeding ---");
    
    
    
    const jsonData = fs.readFileSync("bookings.json", "utf-8");
    const bookingsData = JSON.parse(jsonData);
    for (const bookingData of bookingsData) {
     
      const newBooking = new Booking(bookingData);
      await newBooking.save(); 
    }
    console.log(`Booking Data seeded successfully (${bookingsData.length} items).`);

  

  } catch (error) {
    console.error("Error seeding the data:", error);
  } finally {
     console.log("--- Data Seeding Complete ---");
  }
}



app.post('/api/bookings', async (req, res) => {
    try {
        
        const newBooking = await Booking.create(req.body);
        
        // Respond with the created booking and a 201 status (Created)
        res.status(201).json({
            success: true,
            data: newBooking
        });
        
    } catch (error) {
        // Handle Mongoose validation errors (e.g., required fields missing, enum mismatch)
        if (error.name === 'ValidationError') {
            const messages = Object.values(error.errors).map(val => val.message);
            return res.status(400).json({ 
                success: false, 
                error: messages.join(', ') 
            });
        }
        
        // Handle other server errors
        res.status(500).json({ 
            success: false, 
            error: 'Server Error: Could not create booking.' 
        });
        console.error(error);
    }
});

// 2. GET route: Retrieve all bookings

app.get('/api/bookings', async (req, res) => {
    try {
        // Find all bookings in the database
        const bookings = await Booking.find({});
        
        // Respond with the array of bookings and a 200 status (OK)
        res.status(200).json({
            success: true,
            count: bookings.length,
            data: bookings
        });
        
    } catch (error) {
        // Handle server errors
        res.status(500).json({ 
            success: false, 
            error: 'Server Error: Could not retrieve bookings.' 
        });
        console.error(error);
    }
});

// 3. GET route: Retrieve a single booking by ID
app.get('/api/bookings/:id', async (req, res) => {
    try {
        const booking = await Booking.findById(req.params.id);

        if (!booking) {
            // Respond with 404 Not Found if the ID is valid but no document exists
            return res.status(404).json({
                success: false,
                error: `No booking found with id ${req.params.id}`
            });
        }

        // Respond with the found booking
        res.status(200).json({
            success: true,
            data: booking
        });

    } catch (error) {
        // Handle case where the ID format is invalid (e.g., not a valid MongoDB ObjectID)
        if (error.kind === 'ObjectId') {
             return res.status(400).json({ 
                success: false, 
                error: 'Invalid booking ID format.' 
            });
        }
        // Handle other server errors
        res.status(500).json({ 
            success: false, 
            error: 'Server Error: Could not retrieve booking.' 
        });
        console.error(error);
    }
});
