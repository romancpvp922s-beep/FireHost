
const express = require("express");
const app = express();

app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    name: "Firehost Backend",
    status: "Online",
    message: "Firehost API is working!"
  });
});

app.get("/api/status", (req, res) => {
  res.json({ status: "online" });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, "0.0.0.0", () => {
  console.log("Firehost backend running on port " + PORT);
});
