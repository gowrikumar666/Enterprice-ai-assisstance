import { Router } from "express";
import upload from "../middleware/upload";
import { uploadPdf } from "../controllers/uploadController";

const router = Router();

router.post("/", upload.single("file"), uploadPdf);

export default router;