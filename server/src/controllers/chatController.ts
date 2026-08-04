import { Request, Response } from "express";
import openai from "../services/openai";

export const chat = async (req: Request, res: Response) => {
  try {
    const { message } = req.body;

    if (!message) {
      return res.status(400).json({
        error: "Message is required",
      });
    }

    const response = await openai.responses.create({
      model: "gpt-4.1-mini",
      input: message,
    });

    return res.json({
      reply: response.output_text,
    });
  } catch (error: any) {
    console.error(error);

    const status = error?.status || 500;
    const message = error?.response?.data?.error || error?.message || "An unknown error occurred.";

    return res.status(status).json({
      error: message,
    });
  }
};