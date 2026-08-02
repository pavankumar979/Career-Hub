const Profile = require("../models/Profile");

exports.createProfile = async (req, res) => {
  try {
    const profile = await Profile.create({
      user: req.user.id,
      ...req.body,
    });

    res.status(201).json({
      message: "Profile Created",
      profile,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

exports.getProfile = async (req, res) => {
  try {
    const profile = await Profile.findOne({
      user: req.user.id,
    }).populate("user", "name email");

    if (!profile) {
      return res.status(404).json({
        message: "Profile not found",
      });
    }

    res.json(profile);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};