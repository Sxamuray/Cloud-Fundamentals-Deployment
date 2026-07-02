const fs = require("fs");
const path = require("path");

const envExample = path.join(__dirname, ".env.example");
const envFile = path.join(__dirname, ".env");

if (!fs.existsSync(envFile)) {
  fs.copyFileSync(envExample, envFile);
  console.log("Created server/.env from .env.example");
  console.log("Update MONGODB_URI in server/.env with your Atlas connection string.");
} else {
  console.log("server/.env already exists");
}
