const express = require("express");

const router = express.Router();

const {
  applyJob,
  getMyApplications,
  updateStatus,
} = require("../controllers/applicationController");

const authMiddleware = require("../middleware/authMiddleware");
const adminMiddleware = require("../middleware/adminMiddleware");

// Student applies for a job
router.post("/", authMiddleware, applyJob);

// Student views their own applications
router.get("/my", authMiddleware, getMyApplications);

// Admin updates application status
router.put(
  "/:id",
  authMiddleware,
  adminMiddleware,
  updateStatus
);

module.exports = router;