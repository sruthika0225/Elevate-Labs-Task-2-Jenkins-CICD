const express = require("express");

const app = express();
const PORT = process.env.PORT || 3000;

app.get("/", (req, res) => {
  res.send(`
        <h1>Welcome to Node.js Demo App!</h1>
        <h2>DevOps Internship - Task 2</h2>
        <p>CI/CD Pipeline using GitHub Actions, Docker and Jenkins.</p>
        <p>Application is running successfully!</p>
    `);
});

app.get("/health", (req, res) => {
  res.json({
    status: "healthy",
    message: "Application is running",
  });
});

if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
  });
}

module.exports = app;
