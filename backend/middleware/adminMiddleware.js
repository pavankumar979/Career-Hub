module.exports = (req, res, next) => {
  console.log("Admin Middleware - User:", req.user);

  if (!req.user) {
    return res.status(401).json({
      message: "User not authenticated",
    });
  }

  if (req.user.role !== "admin") {
    return res.status(403).json({
      message: "Access Denied. Admin only.",
      currentRole: req.user.role,
    });
  }

  next();
};