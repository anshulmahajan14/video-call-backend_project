const Meeting = require("../models/Meeting");

exports.createMeeting = async (req, res) => {
  try {
    const title = req.body.title || "Untitled Meeting";
    const meeting = new Meeting({ title });
    await meeting.save();
    res.json({ meetingId: meeting._id, createdAt: meeting.createdAt });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Error creating meeting" });
  }
};
