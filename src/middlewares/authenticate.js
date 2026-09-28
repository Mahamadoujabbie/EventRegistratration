const jwt = require("jsonwebtoken");
require("dotenv").config();

const key = process.env.JWT_SECRET;

//this is the middleware that runs before any user of the system access route
function authenticateToken(req, res, next) {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(403).json({ message: "unauthorised access" });
  }

  const token = String(authHeader).substring(7);

  if (!token) {
    return res.status(401).json({ message: "Access token required" });
  }

  try {
    const user = jwt.verify(token, key);
    req.user = user;

    if (req.user.status == "active") {
      return next();
    }
    return res.status(403).json({ message: "unauthorized access" });
  } catch (error) {
    return res.status(403).json({ message: "Invalid or expired token" });
  }
}

module.exports = authenticateToken;
