const User = require("../models/User"); // make sure this is at the top
const jwt = require("jsonwebtoken");


const verifyToken = async (req, res, next) => {
  const token = req.headers.authorization?.split(" ")[1];
  if (!token)
    return res.status(401).json({ message: "Unauthorized. No token provided." });

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user = await User.findById(decoded.userId).select("role"); // get role from DB

    if (!user)
      return res.status(404).json({ message: "User not found." });

    req.user = {
      userId: decoded.userId,
      role: user.role, // now role is definitely defined
    };

    next();
  } catch (err) {
    res.status(401).json({ message: "Invalid token." });
  }
};


const isAdmin = (req, res, next) => {
  if (req.user.role !== "admin")
    return res.status(403).json({ message: "Access denied. Admins only." });
  next();
};

module.exports = { verifyToken, isAdmin }; // ✅ clean and standard
