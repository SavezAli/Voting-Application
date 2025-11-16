const express = require("express");
const bodyParser = require("body-parser");
const User = require('../models/user');
const axios = require("axios");
const routes = express.Router();

const otpStore = {}; // Store OTPs in memory for now

// Fast2SMS API configuration
const FAST2SMS_API_KEY = "YwEQkpJbSdr3zKXalvPeq2mTZLny8IOA6FVDWMsug1HNjRx7o9G9txNvR243YlJwEk6si5nUPcFpSALV";

// Route to send OTP
routes.post("/send-otp", async (req, res) => {
  console.log("Received OTP request:", req.body);

  const { mobile } = req.body; // ✅ Extract correctly
  if (!mobile) {
    return res.status(400).json({ message: "Phone number is required" });
  }

  const otp = Math.floor(Math.random() * 900000) + 100000; // Generate 6-digit OTP
  otpStore[mobile] = otp; // ✅ Store OTP
  console.log("Generated OTP:", otp);
  const messageData = {
    route: "otp",
    sender_id: "TXTIND",
    language: "english",
    numbers: mobile,  // ✅ Ensure it's a string
    variables_values: otp.toString(),
  };

  try {
    const response = await axios.post("https://www.fast2sms.com/dev/bulkV2", messageData, {
      headers: {
        authorization: FAST2SMS_API_KEY, // ✅ Use env variable
        "Content-Type": "application/json",
      },
    });
    console.log("otp",otp);
    console.log("OTP Sent Response:", response.data);
    return res.json({ message: "OTP sent successfully" });
  } catch (error) {
    console.error("Error sending OTP:", error.response?.data || error.message);
    return res.status(500).json({ message: "Error sending OTP" });
  }
});


// Route to send OTP with aadharCardNumber
routes.post("/send-otp-forgot-password", async (req, res) => {
  console.log("Received OTP request for forgot password:", req.body);

  const { aadharCardNumber } = req.body;
  if (!aadharCardNumber) {
    return res.status(400).json({ message: "Aadhaar card number is required" });
  }

  try {
    // Find the user by Aadhaar card number
    const user = await User.findOne({ aadharCardNumber });
    

    if (!user) {
      return res.status(404).json({ message: "Aadhaar not registered" });
    }

    const mobile = user.mobile; // Extract registered mobile number
    if (!mobile) {
      return res.status(400).json({ message: "Mobile number not found" });
    }

    const otp = Math.floor(100000 + Math.random() * 900000); // Generate 6-digit OTP
    otpStore[aadharCardNumber] = otp; // Store OTP temporarily

    console.log("Generated OTP:", otp);

    const messageData = {
      route: "otp",
      sender_id: "TXTIND",
      language: "english",
      numbers: mobile,
      variables_values: otp.toString(),
    };

    // Send OTP via Fast2SMS
    const response = await axios.post("https://www.fast2sms.com/dev/bulkV2", messageData, {
      headers: {
        authorization: FAST2SMS_API_KEY,
        "Content-Type": "application/json",
      },
    });

    console.log("OTP Sent Response:", response.data);
    return res.json({ message: "OTP sent successfully" });

  } catch (error) {
    console.error("Error sending OTP:", error.response?.data || error.message);
    return res.status(500).json({ message: "Error sending OTP" });
  }
});


// Route to verify OTP
routes.post("/verify-otp", (req, res) => {
  const { mobile, otp } = req.body; // ✅ Use "mobile" instead of "phone"

  if (!mobile || !otp) {
    return res.status(400).json({ message: "Mobile number and OTP are required" });
  }

  const storedOtp = otpStore[mobile];
  console.log("Stored OTP:", storedOtp);

  if (!storedOtp) {
    return res.status(400).json({ message: "OTP expired or invalid mobile number" });
  }

  if (otp == storedOtp) { // ✅ Compare directly
    delete otpStore[mobile]; // ✅ Remove OTP after successful verification
    return res.json({ verified: true, message: "OTP verified successfully" });
  } else {
    return res.status(400).json({ verified: false, message: "Invalid OTP" });
  }
});


// Route to verify OTP aadhar
routes.post("/verify-otp-aadhar", (req, res) => {
  const {otp, aadharCardNumber} = req.body; // ✅ Use "mobile" instead of "phone"

  if (!otp) {
    return res.status(400).json({ message: " OTP are required" });
  }

  const storedOtp = otpStore[aadharCardNumber];
  console.log("Stored OTP:", storedOtp);

  if (!storedOtp) {
    return res.status(400).json({ message: "OTP expired or invalid mobile number" });
  }

  if (otp == storedOtp) { // ✅ Compare directly
    delete otpStore[aadharCardNumber]; // ✅ Remove OTP after successful verification
    return res.json({ verified: true, message: "OTP verified successfully" });
  } else {
    return res.status(400).json({ verified: false, message: "Invalid OTP" });
  }
});


module.exports = routes;