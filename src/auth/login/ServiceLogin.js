require("dotenv").config();
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const pool = require("../../configuration/connection");

//login services
const Post = async (req, res) => {

  //trying a problem
  try {
    if (!pool) {
      return res.status(503).json({ message: "Database is not available." });
    }

    const { email, password } = req.body;

    if (!email) {
      return res.status(400).json({ message: "email is required." });
    }

    if (!String(email).includes("@")) {
      return res.status(401).json({ message: "unprocessable entity." });
    }

    if (!password) {
      return res.status(400).json({ message: "password is required." });
    }

    const cleanEmail = String(email).trim().toLowerCase();

    if (!cleanEmail) {
      return res.status(400).json({ message: "Please provide valid email" });
    }

    const [rows] = await pool.query(
      "SELECT name, id, password, role, status FROM users WHERE email = ?",
      [cleanEmail],
    );

    const existingUser = rows[0];

    if (!existingUser) {
      return res.status(401).json({ message: "Unauthorized access" });
    }

    const correctPassword = await bcrypt.compare(
      password,
      existingUser.password,
    );

    if (!correctPassword) {
      return res.status(401).json({ message: "Invalid credentials" });
    }


    // this token can only created if everything went right
    // creating a jwttoken and putting id, role, status and name in the token because we will need them later.
    const token = jwt.sign(
      {
        id: existingUser.id,
        role: existingUser.role,
        status: existingUser.status,
        name: existingUser.name,
      },
      process.env.JWT_SECRET,
      {
        expiresIn: "1h",
      },
    );

    return res.status(200).json({ token });


  }
  // what to do if there is an error
  catch (error) {
    console.error("Login error:", error);
    return res.status(500).json({
      message: "Login failed.",
      error: error.message,
    });
  }
};

module.exports = Post;
