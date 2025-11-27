const ZONES = [
    {
        id: "ZONE_A",
        name: "City Center",
        center: { lat: 12.9716, lng: 77.5946 },
        radiusKm: 3,
    },
    {
        id: "ZONE_B",
        name: "Airport Area",
        center: { lat: 13.1986, lng: 77.7066 },
        radiusKm: 4,
    },
    {
        id: "ZONE_C",
        name: "Old Town",
        center: { lat: 12.9763, lng: 77.6033 },
        radiusKm: 2,
    },
];

function getDistanceKm(lat1, lng1, lat2, lng2) {
    const R = 6371;
    const dLat = ((lat2 - lat1) * Math.PI) / 180;
    const dLng = ((lng2 - lng1) * Math.PI) / 180;
    const a =
        Math.sin(dLat / 2) * Math.sin(dLat / 2) +
        Math.cos((lat1 * Math.PI) / 180) *
        Math.cos((lat2 * Math.PI) / 180) *
        Math.sin(dLng / 2) *
        Math.sin(dLng / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c;
}

function getZoneForLocation(lat, lng) {
    for (const zone of ZONES) {
        const distance = getDistanceKm(lat, lng, zone.center.lat, zone.center.lng);
        if (distance <= zone.radiusKm) {
            return zone;
        }
    }
    return null;
}

module.exports = { ZONES, getZoneForLocation };
