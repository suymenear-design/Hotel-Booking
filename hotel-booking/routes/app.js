const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

// routes
const userRoutes = require("./routes/users");
app.use("/users", userRoutes);

// test API
app.get("/", (req, res) => {
  res.send("Hotel Booking API is running 🚀");
});

const PORT = 5000;

app.listen(PORT, () => {
  console.log("Server running on port " + PORT);
});