const express = require("express");
const router = express.Router();
const Chat = require("../models/Chat");
const auth = require("../middleware/auth");

router.get("/", auth, async (req, res) => {
  const chats = await Chat.find({ userId: req.user.id });
  res.json(chats);
});

module.exports = router;