const path = require("path");
require("dotenv").config({ path: path.resolve(__dirname, ".env") });

const express = require("express");
const cors = require("cors");
const fs = require("fs");
const https = require("https");

const authRoutes = require("./routes/authRoutes");

const app = express();
const HTTPS_PORT = Number(process.env.PORT || 5509);
const bodyLimit = "10mb";

// Security & Parsers
app.use(cors({ origin: true, credentials: true }));
app.use(express.json({ limit: bodyLimit }));
app.use(express.urlencoded({ extended: true, limit: bodyLimit }));

// SSL Configuration
const certDir = "C:/Utils/STAR.yjktechnologies.com_cert_Nov2026";
const sslOptions = {
  key: fs.readFileSync(path.resolve(certDir, "STAR.yjktechnologies.com_key.key")),
  cert: fs.readFileSync(path.resolve(certDir, "STAR.yjktechnologies.com.crt")),
  ca: fs.readFileSync(path.resolve(certDir, "STAR.yjktechnologies.com.ca-bundle")),
};

// Routes
app.use("/api/auth", authRoutes);

app.get("/api/health", (req, res) => {
  res.json({ status: "OK", protocol: "HTTPS" });
});

app.get("/", (req, res) => {
  res.send("YJK Job Portal API is running over HTTPS!");
});

https.createServer(sslOptions, app).listen(HTTPS_PORT, () => {
  console.log(`HTTPS server running on port ${HTTPS_PORT}`);
});