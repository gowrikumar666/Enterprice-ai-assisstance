import { PDFLoader } from "@langchain/community/document_loaders/fs/pdf";

export const extractPdfText = async (filePath: string) => {
  const loader = new PDFLoader(filePath);

  const docs = await loader.load();

  const text = docs.map(doc => doc.pageContent).join("\n");

  return text;
};