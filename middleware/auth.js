const jwt = require("jsonwebtoken");

module.exports = function (req, res, next) {
  try {
    const header = req.headers.authorization || req.headers.Authorization;

    if (!header) {
      return res
        .status(401)
        .json({ success: false, message: "No token provided" });
    }

    // Accept "Bearer xyz" OR directly "xyz"
    let token = header.startsWith("Bearer ")
      ? header.substring(7)
      : header;

    if (!token || token.trim() === "") {
      return res
        .status(401)
        .json({ success: false, message: "Invalid token" });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;

    next();

  } catch (err) {
    console.error("AUTH ERROR:", err.message);
    return res
      .status(401)
      .json({ success: false, message: "Invalid token" });
  }
};
