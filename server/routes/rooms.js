const express = require("express");
const router = express.Router();
const bcrypt = require("bcrypt");
const Room = require("../models/Room");
const authMiddleware = require("../middleware/auth");

// GET /rooms/public
router.get("/public", authMiddleware, async (req, res) => {
  try {
    const rooms = await Room.find({ isPrivate: false }).select("name createdAt");
    res.json(rooms);
  } catch (err) {
    res.status(500).json({ error: "Server error." });
  }
});

// POST /rooms/create
router.post("/create", authMiddleware, async (req, res) => {
  try {
    const { name, isPrivate, password } = req.body;
    if (!name) return res.status(400).json({ error: "Room name is required." });

    const existing = await Room.findOne({ name });
    if (existing) return res.status(409).json({ error: "Room already exists." });

    let hashedPassword = null;
    if (isPrivate && password) {
      hashedPassword = await bcrypt.hash(password, 12);
    }

    const room = new Room({
      name,
      isPrivate: !!isPrivate,
      password: hashedPassword,
      createdBy: req.user.id,
    });

    await room.save();
    res.status(201).json({ message: "Room created.", room: { name: room.name, isPrivate: room.isPrivate } });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error." });
  }
});

// POST /rooms/join
router.post("/join", authMiddleware, async (req, res) => {
  try {
    const { name, password } = req.body;
    if (!name) return res.status(400).json({ error: "Room name is required." });

    const room = await Room.findOne({ name });
    if (!room) return res.status(404).json({ error: "Room does not exist." });

    if (room.isPrivate) {
      if (!password) return res.status(403).json({ error: "Password required for private room." });
      const match = await bcrypt.compare(password, room.password);
      if (!match) return res.status(403).json({ error: "Incorrect room password." });
    }

    res.json({ message: "Joined room.", room: { name: room.name, isPrivate: room.isPrivate } });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error." });
  }
});

module.exports = router;
