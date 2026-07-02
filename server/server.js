const path = require("path");
require("dotenv").config({ path: path.join(__dirname, ".env") });

const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const notesRouter = require("./routes/notes");

const app = express();
const PORT = process.env.PORT || 5000;
const MONGODB_URI = process.env.MONGODB_URI;
const isProduction = process.env.NODE_ENV === "production";

app.use(cors());
app.use(express.json());

app.get("/api/health", (req, res) => {
  const usingMemory = process.env.USE_MEMORY_DB === "true";

  res.json({
    status: "ok",
    storage: usingMemory ? "memory" : "mongodb",
    database: usingMemory
      ? "in-memory (local only)"
      : mongoose.connection.readyState === 1
        ? "connected"
        : "disconnected",
  });
});

app.use("/api/notes", notesRouter);

const publicPath = path.join(__dirname, "public");
app.use(express.static(publicPath));

app.get("*", (req, res) => {
  if (req.path.startsWith("/api")) {
    return res.status(404).json({ message: "API route not found" });
  }

  res.sendFile(path.join(publicPath, "index.html"));
});

function listen() {
  app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
  });
}

async function startServer() {
  if (process.env.USE_MEMORY_DB === "true") {
    console.warn("Using in-memory storage. Notes will reset when the server restarts.");
    listen();
    return;
  }

  if (!MONGODB_URI) {
    if (isProduction) {
      console.error("MONGODB_URI is not set. Add it to your environment variables.");
      process.exit(1);
    }

    console.warn("MONGODB_URI is not set. Using in-memory storage for local development.");
    process.env.USE_MEMORY_DB = "true";
    listen();
    return;
  }

  try {
    await mongoose.connect(MONGODB_URI);
    console.log("Connected to MongoDB Atlas");
    listen();
  } catch (error) {
    if (isProduction) {
      console.error("Failed to connect to MongoDB:", error.message);
      process.exit(1);
    }

    console.warn(`MongoDB connection failed (${error.message}). Using in-memory storage instead.`);
    process.env.USE_MEMORY_DB = "true";
    listen();
  }
}

startServer();
