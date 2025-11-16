const mongoose = require("mongoose");

// Schema for City and Constituencies
const CitySchema = new mongoose.Schema({
  city: {
    type: String,
    required: true,
    unique: true, // Ensures no duplicate city names
  },
  district: {
    type: String,
    required: true, // District is required
  },
  constituencies: [
    { 
      constituency_number: {
        type: Number,
        required: true, // Constituency number is required
      },
      name: {
        type: String,
        required: true, // Constituency name is required
      },
    },
  ],
});

// Create model
const Location = mongoose.model("Location", CitySchema, "location")

module.exports = Location;
