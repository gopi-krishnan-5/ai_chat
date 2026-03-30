const mongoose = require("mongoose");

const ChatSchema = new mongoose.Schema({
  userId: String,
  prompt: String,
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model("Chat", ChatSchema);