const mongoose = require("mongoose");

const eventSchema = new mongoose.Schema(
    {
        vehicleId: { type: String, required: true },
        zoneId: { type: String },
        type: { type: String, enum: ["ENTER", "EXIT"], required: true },
        at: { type: Date, default: Date.now },
    },
    { timestamps: true }
);

module.exports = mongoose.model("Event", eventSchema);
