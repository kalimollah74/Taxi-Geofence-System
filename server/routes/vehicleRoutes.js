const express = require("express");
const router = express.Router();
const Vehicle = require("../models/Vehicle");
const { ZONES } = require("../utils/zones");

router.get("/:vehicleId/status", async (req, res) => {
    try {
        const { vehicleId } = req.params;
        const vehicle = await Vehicle.findOne({ vehicleId });

        if (!vehicle) {
            return res.status(404).json({ message: "Vehicle not found" });
        }

        const zone =
            vehicle.currentZoneId &&
            ZONES.find((z) => z.id === vehicle.currentZoneId);

        res.json({
            vehicleId: vehicle.vehicleId,
            currentZoneId: vehicle.currentZoneId,
            currentZoneName: zone ? zone.name : "Outside all zones",
            lastLat: vehicle.lastLat,
            lastLng: vehicle.lastLng,
            updatedAt: vehicle.updatedAt,
        });
    } catch (err) {
        console.error("Error getting vehicle status", err);
        res.status(500).json({ message: "Server error" });
    }
});

router.get("/zones/all", (req, res) => {
    res.json(ZONES);
});

module.exports = router;
