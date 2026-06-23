const express = require("express");
const router = express.Router();
const db = require("../db");

// GET ALL
router.get("/", (req, res) => {
  db.query("SELECT * FROM rooms", (err, result) => {
    if (err) return res.send(err);
    res.json(result);
  });
});

// CREATE
router.post("/", (req, res) => {
  const { room_number, type, price, status } = req.body;

  db.query(
    "INSERT INTO rooms (room_number, type, price, status) VALUES (?,?,?,?)",
    [room_number, type, price, status],
    (err) => {
      if (err) return res.send(err);
      res.json({ message: "Room created" });
    }
  );
});

// UPDATE
router.put("/:id", (req, res) => {
  const { room_number, type, price, status } = req.body;

  db.query(
    "UPDATE rooms SET room_number=?, type=?, price=?, status=? WHERE id=?",
    [room_number, type, price, status, req.params.id],
    (err) => {
      if (err) return res.send(err);
      res.json({ message: "Room updated" });
    }
  );
});

// DELETE
router.delete("/:id", (req, res) => {
  db.query("DELETE FROM rooms WHERE id=?", [req.params.id], (err) => {
    if (err) return res.send(err);
    res.json({ message: "Room deleted" });
  });
});

module.exports = router;