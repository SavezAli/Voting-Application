const mongoose = require('mongoose');
const bcrypt = require('bcrypt');

// Define user schema
const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true,
    },
    age: {
        type: Number,
        required: true,
        min: 18,
    },
    email: {
        type: String,
        required: true,
        match: [/^\S+@\S+\.\S+$/, 'Invalid email address.'],
    },
    mobile: {
        type: String,
        required: true,
        match: [/^\d{10}$/, 'Mobile number must be 10 digits.'],
    },
    address: {
        type: String,
        required: true,
        trim: true,
    },
    pincode: {
        type: String,
        required: true,
        match: [/^\d{6}$/, 'Pincode must be 6 digits.'],
    },
    VoterID: {
        type: String,
        required: true,
        unique: true,
        match: [/^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{10}$/, 'Voter ID must be exactly 10 characters long with alphabets and numbers.'],
    },
    aadharCardNumber: {
        type: String,
        required: true,
        unique: true,
        match: [/^\d{12}$/, 'Aadhar Card Number must be 12 digits.'],
    },
    password: {
        type: String,
        required: true,
    },
    city: {
        type: String,
        required: true,
    },
    zone: {
        type: String,
        required: true,
    },
    
    image : {
        type: String,
        required: true
    },
    role: {
        type: String,
        enum: ['voter', 'admin'],
        default: 'voter',
    },
    isVoted: {
        type: Boolean,
        default: false,
    },
    isVerified: {
        type: Boolean,
        default: false,
    },
    toshowResult: {
        type: Boolean,
        default: false,
    },
});

// Pre-save middleware for hashing passwords
userSchema.pre('save', async function (next) {
    if (!this.isModified('password')) return next();
    try {
        const salt = await bcrypt.genSalt(10);
        this.password = await bcrypt.hash(this.password, salt);
        next();
    } catch (error) {
        next(error);
    }
});

// Method for comparing passwords
userSchema.methods.comparePassword = async function (candidatePassword) {
    try {
        return await bcrypt.compare(candidatePassword, this.password);
    } catch (error) {
        throw error;
    }
};

// Create and export the User model
const User = mongoose.model('User', userSchema);
module.exports = User;
