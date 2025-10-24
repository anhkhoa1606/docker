const express = require("express");
const axios = require("axios");
const app = express();

const MOCK_DB_URL = "http://unifaq-mockdb:80/faqs";

app.get("/health", (req, res) => {
  res.json({ status: "OK", service: "UniFAQ App" });
});

app.get("/faqs", async (req, res) => {
  try {
    const response = await axios.get(MOCK_DB_URL);
    res.json(response.data);
  } catch (error) {
    res.status(500).json({ error: "Cannot connect to mock DB" });
  }
});

app.listen(3000, () => console.log("App running at http://localhost:3000"));
