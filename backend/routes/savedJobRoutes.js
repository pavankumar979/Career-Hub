const express = require("express");

const router = express.Router();

const auth = require("../middleware/authMiddleware");

const {
  saveJob,
  getSavedJobs,
  removeSavedJob,
} = require("../controllers/savedJobController");

router.post("/", auth, saveJob);

router.get("/", auth, getSavedJobs);

router.delete("/:id", auth, removeSavedJob);

module.exports = router;