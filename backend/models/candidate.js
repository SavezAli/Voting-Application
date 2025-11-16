// Import mongoose
const mongoose = require('mongoose');
const passport = require('passport');

const candidateSchema = new mongoose.Schema({
    name: {
        type: String, 
        required: true
    },
    party:{
        type: String,
        required: true
    },
    dateOfBirth: {
        type: Date,
        required: true
    },
    gender: {
        type: String,
        required: true
    },
    age: {
        type: Number,
        required: true
    },
    aadharCardNumber: {
        type: String,
        required: true,
        unique: true
    },
    voterCardNumber: {
        type: String,
        required: true,
        unique: true
    },
    mobileNumber: {
        type: String,    
        required: true
    },
    email: {
       type: String,
       required: true
   },
    highestQualification: {
        type: String,
        required: true
    },
    criminalRecord: {
        type: String,
        required: true
    },
    assetsDeclaration:{
        type: String,
        required: true
    },
    city:{
        type: String,
        required: true
    },
    zone: {
        type: String,
        required: true
    },
    vote: [
        {
            user: {
                type: mongoose.Schema.Types.ObjectId,
                ref: 'User',
                required: true
            },
            votedAt: {
                type: Date,
                default: Date.now()
            }
        }
    ],
    voteCount: {
        type: Number,
        default: 0
    },
    passportPhoto: {
        type: String,
        required: true
    },
    partyLogo: {
        type: String,
        required: true
    }
});

const Candidate = mongoose.model('Candidate', candidateSchema);

module.exports = Candidate;
