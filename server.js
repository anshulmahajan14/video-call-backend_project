const express = require("express");
const http = require("http");
const cors = require("cors");
const dotenv = require("dotenv");
const mongoose = require("mongoose");
const { Server } = require("socket.io");
const meetingRoutes = require("./src/routes/meetingRoutes");
const socketHandler = require("./src/socket");

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

// MongoDB (optional for scheduled meetings)
if (process.env.MONGO_URI) {
  mongoose.connect(process.env.MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true })
    .then(() => console.log("✅ MongoDB connected"))
    .catch(err => console.error("❌ MongoDB error:", err.message));
}

app.get("/", (_req, res) => res.send("Video Call Backend OK"));
app.use("/api/meetings", meetingRoutes);

const server = http.createServer(app);

// Setup socket.io
const io = new Server(server, {
  cors: { origin: "*", methods: ["GET","POST"] }
});
socketHandler(io);

const PORT = process.env.PORT || 10000;
server.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
