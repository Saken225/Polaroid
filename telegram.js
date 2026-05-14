import axios from "axios";
import { TOKEN } from "../config/config.js";
import { saveSession } from "../services/sessionStore.js";

export const handleTelegramMessage =
async (message) => {

  const chatId = message.chat.id;
  const text = message.text || "";

  // /start abc123
  if (text.startsWith("/start")) {

    const parts = text.split(" ");

    const token = parts[1]; // UNIQUE ID

    if (token) {
      saveSession(token, chatId);
    }

    await axios.post(
      `https://api.telegram.org/bot${TOKEN}/sendMessage`,
      {
        chat_id: chatId,
        text:
`🚀 Welcome!

Now go back to website and continue editing.`,
      }
    );

    return;
  }

  // fallback
  await axios.post(
    `https://api.telegram.org/bot${TOKEN}/sendMessage`,
    {
      chat_id: chatId,
      text: "Use /start from website link",
    }
  );
};