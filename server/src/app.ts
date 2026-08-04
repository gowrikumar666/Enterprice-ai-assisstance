import path from "path";
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import chatRouter from "./routes/chat";
import uploadRouter from "./routes/upload";

const envCandidates = [
  path.resolve(process.cwd(), ".env"),
  path.resolve(__dirname, ".env"),
  path.resolve(__dirname, "..", ".env"),
  path.resolve(__dirname, "..", "..", ".env"),
];

for (const envPath of envCandidates) {
  dotenv.config({ path: envPath });
}

const app = express();

app.use(cors());
app.use(express.json());
app.use("/api/upload", uploadRouter);
app.use("/api/chat", chatRouter);

export default app;