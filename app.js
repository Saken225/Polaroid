import express from "express";

import cors from "cors";

import webhookRoute
from "./routes/webhookRoute.js";

import sendRoute
from "./routes/sendRoute.js";

const app = express();

app.use(cors());

app.use(express.json());

app.use(webhookRoute);

app.use(sendRoute);

app.get("/", (req, res) => {
  res.send(
    "Backend running 🚀"
  );
});

export default app;