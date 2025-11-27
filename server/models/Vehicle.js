
const mongoose = require("mongoose");

const vehicleSchema = new mongoose.Schema(
    {
        vehicleId: { type: String, required: true, unique: true },
        currentZoneId: { type: String, default: null },
        lastLat: { type: Number },
        lastLng: { type: Number },
    },
    { timestamps: true }
);

module.exports = mongoose.model("Vehicle", vehicleSchema);
