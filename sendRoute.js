import express from "express";
import multer from "multer";
import fs from "fs";

import { sendPhoto } from "../services/sendPhoto.js";
import { getChatId } from "../services/sessionStore.js";

const router = express.Router();
const upload = multer({ dest: "uploads/" });

router.post(
  "/send",
  upload.single("photo"),
  async (req, res) => {

    try {

      const token = req.body.token;

      const chatId = getChatId(token);

      if (!chatId) {
        return res.status(400).send({
          error: "User not connected to Telegram"
        });
      }

      await sendPhoto(chatId, req.file.path);

      fs.unlinkSync(req.file.path);

      res.send({ success: true });

    } catch (err) {

      console.error(err);
      res.status(500).send({ error: "fail" });
    }
  }
);

export default router;