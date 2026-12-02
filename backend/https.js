const path = require("path");
require("dotenv").config({ path: path.resolve(__dirname, ".env") });

const express = require("express");
const cors = require("cors");
const fs = require("fs");
const https = require("https");

const authRoutes = require("./routes/authRoutes");

const app = express();
const HTTPS_PORT = Number(process.env.HTTPS_PORT || process.env.PORT || 5000);
const bodyLimit = process.env.JSON_BODY_LIMIT || "10mb";

// Security & Parsers
app.use(cors({ origin: true, credentials: true }));
app.use(express.json({ limit: bodyLimit }));
app.use(express.urlencoded({ extended: true, limit: bodyLimit }));

// SSL Configuration
const certDir = process.env.SSL_CERT_DIR;
const keyFile = process.env.SSL_KEY_FILE;
const crtFile = process.env.SSL_CRT_FILE;
const caFile = process.env.SSL_CA_FILE;

const sslOptions = {
  key: fs.readFileSync(path.resolve(certDir, keyFile)),
  cert: fs.readFileSync(path.resolve(certDir, crtFile)),
  ...(caFile ? { ca: fs.readFileSync(path.resolve(certDir, caFile)) } : {}),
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