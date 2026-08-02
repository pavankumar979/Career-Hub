const express = require("express");

const router = express.Router();

const auth = require("../middleware/authMiddleware");
const admin = require("../middleware/adminMiddleware");

const {
  getDashboard,
  getUsers,
  getJobs,
  getApplications,
  deleteUser,
  deleteJob,
} = require("../controllers/adminController");

// Admin Dashboard
router.get(
  "/dashboard",
  auth,
  admin,
  getDashboard
);

// Get all users
router.get(
  "/users",
  auth,
  admin,
  getUsers
);

// Get all jobs
router.get(
  "/jobs",
  auth,
  admin,
  getJobs
);

// Get all applications
router.get(
  "/applications",
  auth,
  admin,
  getApplications
);

// Delete User
router.delete(
  "/users/:id",
  auth,
  admin,
  deleteUser
);

// Delete Job
router.delete(
  "/jobs/:id",
  auth,
  admin,
  deleteJob
);

module.exports = router;