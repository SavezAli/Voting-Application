const express = require("express");
const router = express.Router();
const Voted = require("../models/voteduser"); // Replace with the correct path to your Voted model
const User = require('../models/user'); // Replace with the correct path to your User model
const { jwtAuthMiddleware } = require('./../jwt');

router.post("/save-photo", jwtAuthMiddleware, async (req, res) => {
  try {
    const { photo } = req.body; // Base64 photo from the frontend
    
    const userId = req.user.id; // Assuming middleware provides user ID from token
    console.log(userId);

    // Fetch the user details
    const user = await User.findById(userId);

    if (!user) {
      return res.status(404).json({ error: "User not found" });
    }

    // Create a new Voted record
    const newVoted = new Voted({
      userId: user._id,
      username: user.name,
      aadharCardNumber: user.aadharCardNumber,
      passportImage: user.image,
      photo: photo,
    });

    // Save the record to the database
    await newVoted.save();

    res.status(201).json({ message: "Photo saved successfully!" });
  } catch (err) {
    console.error("Error saving photo:", err);
    // Check if the error is a duplicate key error
            if (err.code === 11000) {
                return res.status(400).json({
                    message: "Duplicate key error: The Aadhar Card  already exists."
                });
            }
    res.status(500).json({ error: "An error occurred while saving the photo" });
  }
});

// get voted users
router.get("/votedusers",  async (req, res) => {
  try {
    // Fetch all Voted records
    const votedUsers = await Voted.find().populate('userId');
    res.status(200).json(votedUsers);
  } catch (err) {
    console.error("Error fetching voted users:", err);
    res.status(500).json({ error: "An error occurred while fetching voted users" });
  }
});

module.exports = router;
