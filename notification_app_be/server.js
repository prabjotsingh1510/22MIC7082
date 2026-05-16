const express = require("express");
const axios = require("axios");
const cors = require("cors");
require("dotenv").config();

const { Log } = require("../logging_middleware/logger.js");

const app = express();

app.use(cors());

app.get("/notifications", async (req, res) => {
  try {
    const response = await axios.get(
      "http://4.224.186.213/evaluation-service/notifications",
      {
        headers: {
          Authorization: `Bearer ${process.env.TOKEN}`,
        },
      }
    );

    await Log(
      "backend",
      "info",
      "handler",
      "Notifications fetched successfully"
    );

    res.json(response.data);

  } catch (error) {

    console.log(error.response?.data || error.message);

    await Log(
      "backend",
      "error",
      "handler",
      "Notification fetch failed"
    );

    res.status(500).json({
      error: "Failed to fetch notifications",
    });
  }
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});