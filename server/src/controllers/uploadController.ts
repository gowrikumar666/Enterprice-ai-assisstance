import { Request, Response } from "express";
import { extractPdfText } from "../services/pdfService";

export const uploadPdf = async (req: Request, res: Response) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        message: "No file uploaded",
      });
    }

    const text = await extractPdfText(req.file.path);

    return res.json({
      filename: req.file.originalname,
      text,
    });
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      message: "Failed to process PDF",
    });
  }
};