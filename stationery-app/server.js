require("dotenv").config();

const express = require("express");
const cors = require("cors");
const db = require("./app/models");
const seedInitialData = require("./app/models/seed");

const app = express();

const corsOptions = {
  origin: process.env.CLIENT_ORIGIN || "http://localhost:8081"
};

app.use(cors(corsOptions));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

/**
 * Sync Sequelize models with PostgreSQL, retrying while the database container starts up.
 */
async function syncDatabaseWithRetry(maxAttempts = 10, delayMs = 2000) {
  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    try {
      await db.sequelize.sync({ alter: true });
      console.log("Synced db.");
      await seedInitialData(db);
      return;
    } catch (err) {
      console.log(`Failed to sync db (attempt ${attempt}/${maxAttempts}): ${err.message}`);
      if (attempt === maxAttempts) {
        return;
      }
      await new Promise((resolve) => setTimeout(resolve, delayMs));
    }
  }
}

syncDatabaseWithRetry();

// Simple root route
app.get("/", (req, res) => {
  res.json({ message: "Welcome to stationery-app application." });
});

// Health check route
app.get("/health", async (req, res) => {
  try {
    await db.sequelize.authenticate();
    res.json({ status: "ok", database: "connected" });
  } catch (err) {
    res.status(503).json({ status: "error", database: err.message });
  }
});

const PORT = process.env.NODE_DOCKER_PORT || 8080;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}.`);
});
