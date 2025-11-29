const express = require("express");
const app = express();
const port = 3000;

app.get("/", (req, res) => {
  res.send("🚀 DevOps CI/CD Project Deployed on AWS EC2 using GitHub Actions + Docker!");
});

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
