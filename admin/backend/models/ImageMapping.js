const mongoose = require("mongoose");

const ImageMappingSchema = new mongoose.Schema({
    eventId: { type: mongoose.Schema.Types.ObjectId, ref: "Event", required: true, unique: true },
    imageUrl: { type: String, required: true }
});

module.exports = mongoose.model("ImageMapping", ImageMappingSchema);
