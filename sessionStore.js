const sessions = new Map();

/**
 * token -> chatId
 */

export const saveSession =
(token, chatId) => {
  sessions.set(token, chatId);
};

export const getChatId =
(token) => {
  return sessions.get(token);
};