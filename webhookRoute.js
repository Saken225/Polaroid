import express from "express";
import { TOKEN } from "../config/config.js";
import { handleTelegramMessage } from "../bot/telegram.js";

const router = express.Router();

router.post(`/bot${TOKEN}`, async (req, res) => {

  try {

    const message = req.body.message;

    await handleTelegramMessage(message);

    res.sendStatus(200);

  } catch (err) {

    console.error(err);
    res.sendStatus(500);
  }
});

export default router;