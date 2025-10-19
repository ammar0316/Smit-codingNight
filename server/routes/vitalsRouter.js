const express = require("express");
const VitalsModel = require("../models/vitalsModel");

const vitalsRouter = express.Router();

// ✅ POST route: Add new vitals record
vitalsRouter.post("/add", async (req, res) => {
  try {
    const { userEmail, bp, sugar, weight, temperature } = req.body;

    if (!userEmail) {
      return res.status(400).json({ message: "User email is required" });
    }

    const newVitals = await VitalsModel.create({
      userEmail,
      bp,
      sugar,
      weight,
      temperature,
    });

    res.status(200).json({ message: "Vitals record added", data: newVitals });
  } catch (err) {
    console.error("Error adding vitals:", err);
    res.status(500).json({ message: "Server error adding vitals" });
  }
});

// ✅ GET route: Fetch all vitals for a user
vitalsRouter.get("/user/:email", async (req, res) => {
  try {
    const { email } = req.params;
    const records = await VitalsModel.find({ userEmail: email }).sort({ date: -1 });
    res.status(200).json(records);
  } catch (err) {
    console.error("Error fetching vitals:", err);
    res.status(500).json({ message: "Server error fetching vitals" });
  }
});

module.exports = vitalsRouter;
