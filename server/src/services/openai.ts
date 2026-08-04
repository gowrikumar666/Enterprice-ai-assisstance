import path from "path";
import dotenv from "dotenv";
import OpenAI from "openai";

const envCandidates = [
  path.resolve(process.cwd(), ".env"),
  path.resolve(__dirname, ".env"),
  path.resolve(__dirname, "..", ".env"),
  path.resolve(__dirname, "..", "..", ".env"),
];

for (const envPath of envCandidates) {
  dotenv.config({ path: envPath });
}

const apiKey = process.env.OPENAI_API_KEY;

if (!apiKey) {
  throw new Error(
    "Missing OPENAI_API_KEY. Add it to server/.env or server/src/services/.env."
  );
}

const openai = new OpenAI({ apiKey });

export default openai;