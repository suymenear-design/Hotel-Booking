require("dotenv").config();

const express = require("express");
const cors = require("cors");
const db = require("./db");

const app = express();

app.use(cors());
app.use(express.json());

// Get all rooms
app.get("/rooms", (req, res) => {
  db.query("SELECT * FROM rooms", (err, result) => {
    if (err) {
      return res.status(500).json(err);
    }
    res.json(result);
  });
});

// Add room
app.post("/rooms", (req, res) => {
  const { room_name, price, status } = req.body;

  db.query(
    "INSERT INTO rooms (room_name, price, status) VALUES (?, ?, ?)",
    [room_name, price, status],
    (err, result) => {
      if (err) {
        return res.status(500).json(err);
      }

      res.json({
        message: "Room added successfully",
        id: result.insertId,
      });
    }
  );
});

app.listen(process.env.PORT, () => {
  console.log(`Server running on port ${process.env.PORT}`);
});