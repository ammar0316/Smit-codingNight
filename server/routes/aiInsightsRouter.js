const express = require("express");
const multer = require("multer");
const path = require("path");
const fs = require("fs");
const aiInsightsSchema = require("../models/aiInsightsModel");
const { GoogleGenerativeAI } = require("@google/generative-ai");

const aiInsightrouter = express.Router();

// Initialize Gemini AI with your key
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

// ✅ Multer setup for file upload
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const dir = path.join(__dirname, "../userReports");
    if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
    cb(null, dir);
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname);
  },
});

const upload = multer({ storage });

// POST: Upload report & generate AI insight
aiInsightrouter.post("/analyze", upload.single("reportFile"), async (req, res) => {
  try {
    const { userEmail, prompt } = req.body;
    const reportTitle = req.file ? req.file.originalname : "Unknown Report";

    if (!userEmail || !prompt) {
      return res.status(400).json({ message: "User email and prompt are required" });
    }

    if (!req.file) {
      return res.status(400).json({ message: "Report file is required" });
    }

    console.log("Uploading file:", req.file.filename);

    // Step 1: Send prompt to Gemini AI
    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
    const result = await model.generateContent(prompt);
    const aiResponse = result.response.text();

    // Step 2: Save AI response to MongoDB
    const newInsight = await aiInsightsSchema.create({
      userEmail,
      reportTitle,
      prompt,
      aiResponse,
    });

    console.log("AI Insight saved:", newInsight._id);

    res.status(200).json({
      message: "AI insight generated and saved successfully",
      data: newInsight,
    });
  } catch (err) {
    console.error("Gemini AI error:", err);
    res.status(500).json({ message: "Error generating AI insight", error: err.message });
  }
});

// GET: Fetch all AI insights for a specific user
// aiInsightrouter.get("/user/:email", async (req, res) => {
//   try {
//     const { email } = req.params;
//     const insights = await AiInsightModel.find({ userEmail: email }).sort({ _id: -1 });
//     res.status(200).json(insights);
//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ message: "Error fetching AI insights" });
//   }
// });

module.exports = aiInsightrouter;
