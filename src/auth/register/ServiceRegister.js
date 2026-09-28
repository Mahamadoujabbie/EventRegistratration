const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const pool = require("../../configuration/connection");

// the register service
const Post = async (req, res) => {
  //trying an error
  try {
    if (!pool) {
      return res.status(503).json({ message: "Database is not available." });
    }

    const { name, email, password, status } = req.body;
    if (!name) {
      return res.status(400).json({
        message: "Name is required.",
      });
    }

    if (!email) {
      return res.status(400).json({
        message: "email is required.",
      });
    }

    if (!String(email).includes("@")) {
      return res.status(401).json({
        message: "unprocessable entity.",
      });
    }

    if (!password) {
      return res.status(400).json({
        message: "password is required.",
      });
    }

    if (password.length < 6) {
      return res.status(400).json({
        message: "password must be greater 6",
      });
    }

    const cleanName = name.trim();
    const cleanEmail = email.trim().toLowerCase();

    if (!cleanName || !cleanEmail) {
      return res.status(400).json({
        message: "Please provide valid name and email",
      });
    }

    
    //finding the user in the db with the email they entered
    //the this  will return an array of objects
    const [existingUsers] = await pool.query(
      "SELECT id FROM users WHERE email = ?",
      [cleanEmail],
    );

    //if the lenght of an array if above zero, that means a user with the same email is already in the db.
    if (existingUsers.length > 0) {
      return res.status(409).json({ message: "User already exists." });
    }

    //but if the user is not in the db, then hasd the password with the cryptographic hash function and save the user into the db as the new user.
    const hashedPassword = await bcrypt.hash(password, /*salt*/ 10);

    const [result] = await pool.query(
      "INSERT INTO users (name, email, password, status, role) VALUES (?, ?, ?, ?, ?)",
      [cleanName, cleanEmail, hashedPassword, status || "active", "user"],
    );

    return res.status(201).json({
      message: "User registered successfully.",
    });
  } catch (error) {
    // what to do if anything went wrong
    console.error("Registration error:", error);
    return res.status(500).json({
      message: "User registration failed.",
      error: error.message,
    });
  }
};

module.exports = Post;
