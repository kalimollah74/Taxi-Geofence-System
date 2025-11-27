# Geofence Event Processing Service (MERN)

This project implements a simple **Geofence Event Processing service** for a taxi company using the **MERN stack**.

A taxi sends its **GPS location (latitude, longitude)** to the backend.  
The backend checks if this location is inside any predefined geofence zone and generates ENTER or EXIT events when the taxi moves between zones.  

A small React frontend is provided to:
- Simulate sending location events
- Check the current zone of a given vehicle
- View responses in a clean, responsive UI with a navbar and plain CSS

---

## 1. Tech Stack

**Backend**
- Node.js
- Express.js
- MongoDB + Mongoose
- dotenv
- CORS

**Frontend**
- React (Vite)
- Plain CSS
  
## 2. Folder Structure

```text
geofence-taxi-service/
  backend/
    config/
      db.js            
    models/
      Vehicle.js        
      Event.js           
    routes/
      eventRoutes.js     
      vehicleRoutes.js   
    utils/
      zones.js           
    .env.example        
    .env                 
    package.json
    server.js          

  client/
    src/
      components/
        Navbar.jsx      
      pages/
        Dashboard.jsx    
        StatusPage.jsx  
      App.jsx           
      App.css            
      main.jsx
      index.css          
    vite.config.js
    package.json

  README.md             
