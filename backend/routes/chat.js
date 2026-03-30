const express = require("express");
const router = express.Router();
const Chat = require("../models/Chat");
const auth = require("../middleware/auth");
const { GoogleGenAI } = require("@google/genai");

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

router.post("/send", auth, async (req, res) => {
  const { prompt } = req.body;

  try {
    if (!prompt) {
      return res.status(400).json({ message: "Prompt is required" });
    }

    const result = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: `Answer simply and clearly: ${prompt}`
    });

    const response = result.text;

    await Chat.create({
      userId: req.user.id,
      prompt,
    });

    res.json({ response });

  } catch (err) {
    console.error("Chat route error:", err);
    res.status(500).json({
      message: err.message || "AI Error"
    });
  }
});

module.exports = router;