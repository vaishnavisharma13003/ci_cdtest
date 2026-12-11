const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("My first CI/CD backend is running!");
});

app.get("/api/employees", (req, res) => {
  res.json([
    { id: 1, name: "Rahul", role: "Developer" },
    { id: 2, name: "Priya", role: "Designer" },
  ]);
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
