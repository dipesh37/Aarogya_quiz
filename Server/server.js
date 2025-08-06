const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

console.log("✅ Loaded MONGO_URI:", process.env.MONGO_URI);

const app = express();
app.use(cors());
app.use(express.json());

// MongoDB Connection
mongoose
  .connect(process.env.MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => console.log("✅ MongoDB Connected"))
  .catch((err) => console.error("❌ MongoDB Error:", err));

// Schema
const submissionSchema = new mongoose.Schema({
  email: { type: String, required: true },
  answer: { type: String, required: true },
  submittedAt: { type: Date, default: Date.now },
});

const Submission = mongoose.model("Submission", submissionSchema);

// API route
app.post("/submit", async (req, res) => {
  const { email, answer } = req.body;

  if (!email || !email.endsWith("@nitj.ac.in")) {
    return res.status(400).json({ message: "Invalid NITJ email." });
  }

  if (!answer) {
    return res.status(400).json({ message: "Answer cannot be empty." });
  }

  try {
    const newSubmission = new Submission({ email, answer });
    await newSubmission.save();
    res.status(200).json({ message: "Submission successful!" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error. Please try again." });
  }
});

// Start Server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
