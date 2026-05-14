import dotenv from "dotenv";

dotenv.config();

export const TOKEN =
  process.env.TOKEN;

export const PORT =
  process.env.PORT || 3000;

console.log(TOKEN);