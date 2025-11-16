const express = require('express');
const routes = express.Router(); // Use Router() for defining routes
const Candidate = require('../models/candidate');
const User = require('../models/user');
const { jwtAuthMiddleware } = require('./../jwt');
const multer = require('multer');
 

// Middleware to check if user is an admin
const checkAdminRole = async (userId) => {
    try {
        const user = await User.findById(userId);
        return user && user.role === "admin"; // Ensure user exists and check role
    } catch (error) {
        return false;
    }
};

// adding photo directly into database  ussing buffer
const storage = multer.memoryStorage();

const upload = multer({ storage });

// POST route to add a new candidate
routes.post(
    '/',
    jwtAuthMiddleware,
    upload.fields([
        { name: 'passportPhoto', maxCount: 1 },
        { name: 'partyLogo', maxCount: 1 }
    ]),
    async (req, res) => {
        try {
            // Check if the user is an admin
            const isAdmin = await checkAdminRole(req.user.id);
            if (!isAdmin) {
                return res.status(403).json({ message: "Unauthorized access, you are not an admin" });
            }

            // Extract candidate data from the request body
            const data = req.body;

            // Ensure files are uploaded correctly
            if (req.files) {
                if (req.files.passportPhoto && req.files.passportPhoto[0]) {
                    data.passportPhoto = req.files.passportPhoto[0].buffer.toString('base64');
                } else {
                    return res.status(400).json({ message: "Passport photo is required." });
                }

                if (req.files.partyLogo && req.files.partyLogo[0]) {
                    data.partyLogo = req.files.partyLogo[0].buffer.toString('base64');
                } else {
                    return res.status(400).json({ message: "Party logo is required." });
                }
            } else {
                return res.status(400).json({ message: "Files are missing in the request." });
            }

            // Create a new candidate instance and save it to the database
            const newCandidate = new Candidate(data);
            const response = await newCandidate.save();

            // Return success response
            res.status(201).json({ message: "Candidate added successfully!", response });
        } catch (error) {
            console.error("Error adding candidate:", error); // Log the error

            // Check if the error is a duplicate key error
            if (error.code === 11000) {
                return res.status(400).json({
                    message: "Duplicate key error: The Aadhar Card or Voter Card number already exists."
                });
            }

            // Generic error message for other errors
            res.status(500).json({ err: error.message });
        }
    }
);

// GET route to fetch candidates by city and zone
routes.get('/', async (req, res) => {
    try {
      const { city, zone } = req.query; // Extract city and zone from query parameters
      let filter = {};
  
      if (city) {
        filter.city = city;
      }
      if (zone) { 
        filter.zone = zone;
      }
  
      const candidates = await Candidate.find(filter); // Fetch candidates based on filter
      res.status(200).json(candidates); // Respond with candidates
    } catch (error) {
      console.error('Error fetching candidates:', error); // Log error for debugging
      res.status(500).json({ err: 'Internal server error' });
    }
  });
  



// PUT route to update a candidate
routes.put('/:candidateId', jwtAuthMiddleware, async (req, res) => {
    try {
        if (!await checkAdminRole(req.user.id)) {
            return res.status(403).json({ err: "Unauthorized access, you are not an admin" });
        }

        const candidateId = req.params.candidateId;
        const updatedCandidateData = req.body;

        const response = await Candidate.findByIdAndUpdate(candidateId, updatedCandidateData, {
            new: true,
            runValidators: true
        });
        
        if (!response) {
            return res.status(404).json({ err: "Candidate not found" });
        }
        
        res.status(200).json({ message: "Candidate updated successfully!", response });
    } catch (error) {
        console.error("Error updating candidate:", error); // Log error for debugging
        res.status(500).json({ err: "Internal server error" });
    }
});

// DELETE route to remove a candidate
routes.delete('/:candidateId', jwtAuthMiddleware, async (req, res) => {
    try {
        if (!await checkAdminRole(req.user.id)) {
            return res.status(403).json({ err: "Unauthorized access, you are not an admin" });
        }

        const candidateId = req.params.candidateId;
        const response = await Candidate.findByIdAndDelete(candidateId);
        
        if (!response) {
            return res.status(404).json({ err: "Candidate not found" });
        }
        
        res.status(200).json({ message: "Candidate deleted successfully!", response });
    } catch (error) {
        console.error("Error deleting candidate:", error); // Log error for debugging
        res.status(500).json({ err: "Internal server error" });
    }
});

// POST route for voting
routes.post('/vote/:candidateId', jwtAuthMiddleware, async (req, res) => {
    const candidateId = req.params.candidateId;
    const userID = req.user.id;

    try {
        const candidate = await Candidate.findById(candidateId);
        if (!candidate) {
            return res.status(404).json({ err: "Candidate not found" });
        }

        const user = await User.findById(userID);
        if (!user) {
            return res.status(404).json({ err: "User not found" });
        }

        if (user.isVoted) {
            return res.status(403).json({ err: "You have already voted" });
        }
        if (user.role === 'admin') {
            return res.status(403).json({ err: "Admin is not allowed to vote" });
        }

        // Update candidate's votes and user's voting status 
        candidate.vote.push({ user: userID });
        candidate.voteCount++;
        await candidate.save();
        user.isVoted = true;
        await user.save();

        res.status(200).json({ message: "Vote recorded successfully!" });
    } catch (error) {
        console.error("Error recording vote:", error); // Log error for debugging
        res.status(500).json({ err: "Internal server error" });
    }
});

// GET route for vote count
routes.get("/vote/count", async (req, res) => {
    try {
        const candidates = await Candidate.find().sort({ voteCount: 'desc' });
        const response = candidates.map((item) => ({
            partyName: item.party,
            voteCount: item.voteCount
        }));
        res.status(200).json({ response });
    } catch (error) {
        console.error("Error fetching vote counts:", error); // Log error for debugging
        res.status(500).json({ err: "Internal server error" });
    }
});

// DELETE route to remove a candidate
routes.delete('/delete/:candidateId', jwtAuthMiddleware, async (req, res) => {
    try {
        if (!await checkAdminRole(req.user.id)) {
            return res.status(403).json({ err: "Unauthorized access, you are not an admin" });
        }

        const candidateId = req.params.candidateId;
        const response = await Candidate.findByIdAndDelete(candidateId);
        
        if (!response) {
            return res.status(404).json({ err: "Candidate not found" });
        }
        
        res.status(200).json({ message: "Candidate deleted successfully!", response });
    } catch (error) {
        console.error("Error deleting candidate:", error); // Log error for debugging
        res.status(500).json({ err: "Internal server error" });
    }
});


module.exports = routes;
