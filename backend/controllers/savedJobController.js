const SavedJob = require("../models/SavedJob");

// Save a Job
exports.saveJob = async (req, res) => {
  try {
    const { jobId } = req.body;

    const alreadySaved = await SavedJob.findOne({
      user: req.user.id,
      job: jobId,
    });

    if (alreadySaved) {
      return res.status(400).json({
        message: "Job already saved",
      });
    }

    const savedJob = await SavedJob.create({
      user: req.user.id,
      job: jobId,
    });

    res.status(201).json({
      message: "Job Saved Successfully",
      savedJob,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// Get Saved Jobs
exports.getSavedJobs = async (req, res) => {
  try {
    const jobs = await SavedJob.find({
      user: req.user.id,
    }).populate("job");

    res.status(200).json(jobs);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// Remove Saved Job
exports.removeSavedJob = async (req, res) => {
  try {
    await SavedJob.findByIdAndDelete(req.params.id);

    res.status(200).json({
      message: "Saved Job Removed",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};