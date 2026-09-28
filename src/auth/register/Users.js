const pool = require("../../configuration/connection");
const bcrypt = require("bcryptjs");
require("dotenv").config();

name = process.env.AdminName;
email = process.env.AdminEmail;
password = process.env.AdminPassword;
role = process.env.AdminRole;

const UserTable = async () => {
  const hashedPassword = await bcrypt.hash(password, 10);
  try {
    await pool.query(`
    CREATE TABLE IF NOT EXISTS users (
      id INT AUTO_INCREMENT PRIMARY KEY,
      name VARCHAR(100) NOT NULL,
      email VARCHAR(300) NOT NULL UNIQUE,
      password VARCHAR(500) NOT NULL,
      status VARCHAR(50) NOT NULL,
      role VARCHAR(50) NOT NULL
    );
  `);
  } catch (error) {
    console.error("Error creating users table:", error);
  }

  const [user] = await pool.query("SELECT * FROM users");
  if (user.length < 1) {
    await pool.query(
      "INSERT INTO users (name, email, password, status, role) VALUES (?, ?, ?, ?, ?)",
      [name, email, hashedPassword, "active", role],
    );
  }
};

module.exports = UserTable;
