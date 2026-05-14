import axios from "axios";
import FormData from "form-data";
import fs from "fs";

import { TOKEN }
from "../config/config.js";

export const sendPhoto =
async (
  chatId,
  filePath
) => {

  const formData =
    new FormData();

  formData.append(
    "chat_id",
    chatId
  );

  formData.append(
    "photo",
    fs.createReadStream(filePath)
  );

  await axios.post(
    `https://api.telegram.org/bot${TOKEN}/sendPhoto`,
    formData,
    {
      headers:
        formData.getHeaders(),
    }
  );
};