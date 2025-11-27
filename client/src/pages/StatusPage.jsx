import React, { useState } from "react";

const StatusPage = () => {
  const [vehicleId, setVehicleId] = useState("");
  const [status, setStatus] = useState(null);
  const [errorMsg, setErrorMsg] = useState("");

  const handleCheck = async () => {
    setErrorMsg("");
    setStatus(null);

    if (!vehicleId.trim()) {
      setErrorMsg("Please enter vehicle ID");
      return;
    }

    try {
      const res = await fetch(
        `http://localhost:5000/api/vehicles/${vehicleId}/status`
      );
      const data = await res.json();

      if (!res.ok) {
        setErrorMsg(data.message || "Vehicle not found");
      } else {
        setStatus(data);
      }
    } catch (err) {
      console.error(err);
      setErrorMsg("Server not reachable");
    }
  };

  return (
    <section id="status" className="card">
      <h2>Check Vehicle Zone</h2>
      <p className="subtitle">
        See which zone a particular taxi is currently in.
      </p>

      <div className="form inline-form">
        <div className="form-group">
          <label>Vehicle ID</label>
          <input
            type="text"
            value={vehicleId}
            onChange={(e) => setVehicleId(e.target.value)}
            placeholder="e.g. CAB_101"
          />
        </div>
        <button className="btn" onClick={handleCheck}>
          Check Status
        </button>
      </div>

      {errorMsg && <p className="error-msg">{errorMsg}</p>}

      {status && (
        <div className="status-box">
          <p>
            <strong>Vehicle:</strong> {status.vehicleId}
          </p>
          <p>
            <strong>Current Zone:</strong> {status.currentZoneName}
          </p>
          <p>
            <strong>Last Location:</strong> {status.lastLat}, {status.lastLng}
          </p>
          <p>
            <strong>Updated At:</strong>{" "}
            {new Date(status.updatedAt).toLocaleString()}
          </p>
        </div>
      )}
    </section>
  );
};

export default StatusPage;
