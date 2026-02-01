const express = require("express");
const cors = require("cors");

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

// Fake database (in-memory)
let leaderboard = [
  { name: "Varsh", points: 120 },
  { name: "Dharsh", points: 95 },
  { name: "Au", points: 80 }
];

// Home route
app.get("/", (req, res) => {
  res.send("🌱 EcoQuest Backend is running!");
});

// Get leaderboard
app.get("/leaderboard", (req, res) => {
  res.json(leaderboard);
});

// Add / update score
app.post("/leaderboard", (req, res) => {
  const { name, points } = req.body;

  const user = leaderboard.find(u => u.name === name);

  if (user) {
    user.points += points;
  } else {
    leaderboard.push({ name, points });
  }

  res.json({
    message: "Leaderboard updated",
    leaderboard
  });
});

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
