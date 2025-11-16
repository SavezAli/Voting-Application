const mongoose = require("mongoose");

const VotedSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  username: { type: String, required: true },
  aadharCardNumber: { type: String, required: true},
  passportImage : { type: String, required: true },
  photo: { type: String, required: true }, // Base64 photo
  timestamp: { type: Date, default: Date.now }, // Current time
});

module.exports = mongoose.model("Voteduser", VotedSchema);
