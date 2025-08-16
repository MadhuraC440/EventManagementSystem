const express = require("express");
const ImageMapping = require("../models/ImageMapping");
const Event=require('../models/Events')

const router = express.Router();


router.post("/store-image", async (req, res) => {
    const { eventId, imageUrl } = req.body;

    if (!eventId || !imageUrl) {
        return res.status(400).json({ message: "Event ID and image URL are required." });
    }

    try {
        let imageEntry = await ImageMapping.findOne({ eventId });

        if (imageEntry) {
            imageEntry.imageUrl = imageUrl;
            await imageEntry.save();
        } else {
            imageEntry = new ImageMapping({eventId, imageUrl });
            await imageEntry.save();
        }

        res.status(201).json({ message: "Image URL stored successfully.", imageEntry });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});


router.get("/get-image/:eventId", async (req, res) => {
    try {
        const { eventId } = req.params;


        const eventExists = await Event.findById(eventId);
        if (!eventExists) {
            await ImageMapping.deleteOne({ eventId });
            return res.status(404).json({ message: "Event not found." });
        }


        const imageEntry = await ImageMapping.findOne({ eventId });

        if (!imageEntry) {
            return res.status(404).json({ message: "Image not found for this event ID." });
        }

        res.json({ imageUrl: imageEntry.imageUrl });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});
module.exports = router;
