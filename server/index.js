require("dotenv").config();

const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const cors = require("cors");
const mongoose = require("mongoose");
const jwt = require("jsonwebtoken");

const authRoutes = require("./routes/auth");
const roomRoutes = require("./routes/rooms");
const Message = require("./models/Message");
const authMiddleware = require("./middleware/auth");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use("/auth", authRoutes);
app.use("/rooms", roomRoutes);

// Protected: get messages for a room
app.get("/messages/:room", authMiddleware, async (req, res) => {
  try {
    const messages = await Message.find({ room: req.params.room }).sort({ timestamp: 1 });
    res.json(messages);
  } catch (err) {
    res.status(500).json({ error: "Server error." });
  }
});

// Database connection
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("DB Connected"))
  .catch((err) => console.log(err));

// Server setup
const server = http.createServer(app);

const io = new Server(server, {
  cors: { origin: "*" },
});

// Socket authentication middleware
io.use((socket, next) => {
  const token = socket.handshake.auth?.token;
  if (!token) return next(new Error("Authentication error"));
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    socket.user = decoded;
    next();
  } catch {
    next(new Error("Authentication error"));
  }
});

// Socket logic
io.on("connection", (socket) => {
  console.log(`User connected: ${socket.user.username} (${socket.id})`);

  socket.on("join_room", (room) => {
    // Leave all previous rooms except the default socket room
    Array.from(socket.rooms).forEach((r) => {
      if (r !== socket.id) socket.leave(r);
    });
    socket.join(room);
    console.log(`${socket.user.username} joined room: ${room}`);
  });

  socket.on("send_message", async (data) => {
    try {
      const { room, message } = data;
      const sender = socket.user.username;

      const newMessage = new Message({ room, message, sender });
      await newMessage.save();

      io.to(room).emit("receive_message", {
        room,
        message,
        sender,
        timestamp: newMessage.timestamp,
      });
    } catch (err) {
      console.error("Error saving message:", err);
    }
  });

  socket.on("disconnect", () => {
    console.log(`User disconnected: ${socket.user.username} (${socket.id})`);
  });
});

// Start server
server.listen(3001, () => {
  console.log("Server running on port 3001");
});