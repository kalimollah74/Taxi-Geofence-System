import React, { useState } from "react";

const Dashboard = () => {
  const [vehicleId, setVehicleId] = useState("");
  const [lat, setLat] = useState("");
  const [lng, setLng] = useState("");
  const [responseMsg, setResponseMsg] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setResponseMsg("");

    try {
      const res = await fetch("http://localhost:5000/api/events", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          vehicleId,
          lat: Number(lat),
          lng: Number(lng),
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        setResponseMsg(data.message || "Something went wrong");
      } else {
        setResponseMsg(
          `Processed. Current zone: ${
            data.currentZoneId || "Outside all zones"
          }`
        );
      }
    } catch (err) {
      console.error(err);
      setResponseMsg("Server not reachable");
    }
  };

  return (
    <section id="dashboard" className="card">
      <h2>Send Location Event</h2>
      <p className="subtitle">
        Simulate a taxi sending its current GPS location.
      </p>
      <form onSubmit={handleSubmit} className="form">
        <div className="form-group">
          <label>Vehicle ID</label>
          <input
            type="text"
            value={vehicleId}
            onChange={(e) => setVehicleId(e.target.value)}
            placeholder="e.g. CAB_101"
          />
        </div>
        <div className="form-group">
          <label>Latitude</label>
          <input
            type="number"
            value={lat}
            onChange={(e) => setLat(e.target.value)}
            placeholder="12.9716"
            step="0.0001"
          />
        </div>
        <div className="form-group">
          <label>Longitude</label>
          <input
            type="number"
            value={lng}
            onChange={(e) => setLng(e.target.value)}
            placeholder="77.5946"
            step="0.0001"
          />
        </div>
        <button type="submit" className="btn">
          Send Event
        </button>
      </form>

      {responseMsg && <p className="info-msg">{responseMsg}</p>}
    </section>
  );
};

export default Dashboard;
