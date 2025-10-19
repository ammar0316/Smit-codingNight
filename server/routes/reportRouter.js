const express = require("express");
const multer = require("multer");
const path = require("path");
const reportUploadModel = require("../models/reportUploadModel");

const Reportrouter = express.Router();

// ✅ Multer setup for file upload
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, path.join(__dirname, "../userFile")); // folder to save uploaded files
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname); // unique filename
  },
});

const upload = multer({ storage });

// ✅ POST route: Upload a report
Reportrouter.post("/upload", upload.single("reportFile"), async (req, res) => {
  try {
    if (!req.file) return res.status(400).send({ message: "No file uploaded." });

    const fileUrl = `/userFile/${req.file.filename}`;

    const newReport = await reportUploadModel.create({
      fileName: req.file.originalname,
      fileUrl,
      uploadedBy: req.body.userEmail || "Unknown User",
    });

    res.status(200).send({
      message: "Report uploaded successfully!",
      file: newReport,
    });
  } catch (err) {
    console.error(err);
    res.status(500).send({ message: "Error uploading report." });
  }
});

// ✅ GET route: Fetch all uploaded reports
Reportrouter.get("/all", async (req, res) => {
  try {
    const reports = await reportUploadModel.find().sort({ _id: -1 });
    res.status(200).send(reports);
  } catch (err) {
    console.error(err);
    res.status(500).send({ message: "Error fetching reports." });
  }
});

module.exports = Reportrouter;
