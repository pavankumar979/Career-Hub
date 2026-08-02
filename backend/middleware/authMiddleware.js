const jwt = require("jsonwebtoken");

module.exports = (req, res, next) => {
  const authHeader = req.header("Authorization");

  if (!authHeader) {
    return res.status(401).json({
      message: "Access Denied",
    });
  }

  // Remove "Bearer " if present
  const token = authHeader.startsWith("Bearer ")
    ? authHeader.split(" ")[1]
    : authHeader;

  try {
  console.log("Authorization Header:", authHeader);
  console.log("JWT Secret:", process.env.JWT_SECRET);

  const decoded = jwt.verify(token, process.env.JWT_SECRET);

  console.log("Decoded Token:", decoded);

  req.user = decoded;
  next();
} catch (error) {
  console.log("JWT Error:", error);
  return res.status(401).json({
    message: "Invalid Token",
  });
}
};