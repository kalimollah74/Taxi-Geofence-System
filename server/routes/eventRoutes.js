const express = require("express");
const router = express.Router();
const Vehicle = require("../models/Vehicle");
const Event = require("../models/Event");
const { getZoneForLocation } = require("../utils/zones");

router.post("/", async (req, res) => {
    try {
        const { vehicleId, lat, lng, timestamp } = req.body;

        if (!vehicleId || lat == null || lng == null) {
            return res
                .status(400)
                .json({ message: "vehicleId, lat and lng are required" });
        }

        let vehicle = await Vehicle.findOne({ vehicleId });
        if (!vehicle) {
            vehicle = await Vehicle.create({
                vehicleId,
                currentZoneId: null,
                lastLat: lat,
                lastLng: lng,
            });
        }

        const newZone = getZoneForLocation(lat, lng);
        const newZoneId = newZone ? newZone.id : null;
        const oldZoneId = vehicle.currentZoneId;

        const eventsCreated = [];

        if (oldZoneId && oldZoneId !== newZoneId) {
            const exitEvent = await Event.create({
                vehicleId,
                zoneId: oldZoneId,
                type: "EXIT",
                at: timestamp || new Date(),
            });
            eventsCreated.push(exitEvent);
        }

        if (newZoneId && newZoneId !== oldZoneId) {
            const enterEvent = await Event.create({
                vehicleId,
                zoneId: newZoneId,
                type: "ENTER",
                at: timestamp || new Date(),
            });
            eventsCreated.push(enterEvent);
        }

        vehicle.currentZoneId = newZoneId;
        vehicle.lastLat = lat;
        vehicle.lastLng = lng;
        await vehicle.save();

        return res.json({
            message: "Location processed",
            vehicleId,
            currentZoneId: newZoneId,
            eventsCreated,
        });
    } catch (err) {
        console.error("Error processing event", err);
        res.status(500).json({ message: "Server error" });
    }
});

module.exports = router;
