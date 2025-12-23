const express = require("express");
const fs = require("fs");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

const USERS_FILE = "./users.json";

/* SAVE USER (LOGIN / REGISTER) */
app.post("/login", (req, res) => {
  const user = req.body;

  fs.writeFileSync(USERS_FILE, JSON.stringify(user, null, 2));
  res.json({ message: "Login successful", user });
});

/* GET LOGGED USER */
app.get("/user", (req, res) => {
  if (!fs.existsSync(USERS_FILE)) {
    return res.json(null);
  }
  const user = JSON.parse(fs.readFileSync(USERS_FILE));
  res.json(user);
});

app.listen(3000, () => {
  console.log("Backend running on http://localhost:3000");
});
