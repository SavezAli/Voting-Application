const express = require('express');
const routes = express.Router(); // Use Router() for defining routes
const Location = require('../models/location');
const { jwtAuthMiddleware } = require('../jwt');

routes.get('/', jwtAuthMiddleware, async (req, res) => {
    try {
        const locations = await Location.find();
        res.status(200).json(locations);
    } catch (error) {
        console.error('Error fetching locations:', error);
        res.status(500).json({ err: 'Internal server error' });
    }
}); 

// Route to fetch all cities
routes.get("/cities", async (req, res) => {
    try {
      const cities = await Location.distinct("city"); // Fetch unique city names
      res.status(200).json(cities);
    } catch (error) {
      console.error("Error fetching cities:", error);
      res.status(500).json({ error: "Internal server error" });
    }
  });

  //zone according to city select 
  routes.get("/zones/:city", async (req, res) => {
    try {
      const city = req.params.city;
      const zones = await Location.distinct("constituencies", { city: city }); // Fetch unique zone
      res.status(200).json(zones);
      } catch (error) {
        console.error("Error fetching zones:", error);
        res.status(500).json({ error: "Internal server error" });
      }
  });

module.exports = routes;
