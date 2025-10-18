const mongoose = require("mongoose");

const meetingSchema = new mongoose.Schema({
  title: String,
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Meeting", meetingSchema);
