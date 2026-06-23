const express = require("express");
const router = express.Router();
const db = require("../db");

const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");

// GET ALL USERS
router.get("/", (req, res) => {
  db.query("SELECT * FROM users", (err, result) => {
    if (err) return res.send(err);
    res.json(result);
  });
});

// LOGIN (ONLY ONE)
router.post("/login", (req, res) => {
  const { email, password } = req.body;

  db.query("SELECT * FROM users WHERE email=?", [email], (err, result) => {
    if (err) return res.send(err);

    if (result.length === 0) {
      return res.json({ message: "User not found" });
    }

    const user = result[0];

    if (password !== user.password) {
      return res.json({ message: "Wrong password" });
    }

    const token = jwt.sign(
      { id: user.id, role: user.role },
      "secretkey",
      { expiresIn: "1h" }
    );

    res.json({
      message: "Login success",
      token,
      user
    });
  });
});

module.exports = router;