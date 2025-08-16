const express = require('express');
const Event = require('../models/Events'); 
const router = express.Router();
const axios=require('axios')

router.post("/", async (req, res) => {
    try {

        const { eventName, timeOfEvent, type, seat, price, postedBy, imageUrl } = req.body;

        if (!eventName || !timeOfEvent || !type || !seat || !price || !postedBy || !imageUrl) {
            return res.status(400).json({ message: "All fields are required." });
        }
  const postedAt=new Date().toISOString()
  const lastEditedAt=new Date.toISOString()

        const newEvent = new Event({
            eventName,
            timeOfEvent,
            type,
            seat,
            price,
            postedBy,
            postedAt,lastEditedAt
        });

        const savedEvent = await newEvent.save();


        const eventId = savedEvent._id;
        console.log(eventId + "\n" + imageUrl);


        try {
            await axios.post("http://localhost:3000/api/images/store-image", { eventId, imageUrl });
        } catch (imageError) {
            console.error("Error storing the image:", imageError.message);
            return res.status(500).json({ message: "Event created, but failed to store the image." });
        }

        res.status(201).json(savedEvent);
    } catch (err) {
        console.error("Error creating the event:", err.message);
        res.status(500).json({ message: "Failed to create the event." });
    }
});


router.get('/', async (req, res) => {
    try {
        const events = await Event.find();
        res.json(events);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});


router.get('/:id', async (req, res) => {
    
    try {
        const event = await Event.findById(req.params.id);
        if (!event) {
            return res.status(404).json({ message: 'Event not found' });
        }
        res.json(event);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});


router.put('/:id', async (req, res) => {
    try {
        const updatedEvent = await Event.findByIdAndUpdate(
            req.params.id,
            { ...req.body, lastEditedAt: new Date().toISOString() },
            { new: true, runValidators: true } 
        );
        if (!updatedEvent) {
            return res.status(404).json({ message: 'Event not found' });
        }
        res.json(updatedEvent);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});


router.delete('/:id', async (req, res) => {
    try {
        const deletedEvent = await Event.findByIdAndDelete(req.params.id);
        if (!deletedEvent) {
            return res.status(404).json({ message: 'Event not found' });
        }
        res.json({ message: 'Event deleted successfully' });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

module.exports = router;
