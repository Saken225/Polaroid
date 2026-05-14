import { intents }
from "../bot/intents.js";

export const matchIntent = (
  text
) => {

  const lower =
    text.toLowerCase();

  const found = intents.find(
    (intent) =>
      intent.keywords.some(
        (word) =>
          lower.includes(word)
      )
  );

  return found
    ? found.response
    : "I didn't understand that.";
};