import { PDFParse } from "pdf-parse";
import { chunkText } from "../utils/chunkText.js";

export const extractPDFText = async (buffer) => {
  const parser = new PDFParse({
    data: buffer
  });

  try {
    const result = await parser.getText();

    return {
      text: result.text,
      totalPages: result.total
    };
  } finally {
    await parser.destroy();
  }
};

export const cleanText = (text) => {
  return text
    .replace(/\r\n/g, "\n")
    .replace(/[ \t]+/g, " ")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
};

export const processDocument = async (buffer, fileName) => {
  const { text, totalPages } = await extractPDFText(buffer);

  const cleanedText = cleanText(text);

  if (!cleanedText) {
    throw new Error("No extractable text found in PDF");
  }

  const chunks = chunkText(cleanedText);

  return {
    fileName,
    totalPages,
    totalCharacters: cleanedText.length,
    totalChunks: chunks.length,
    chunks: chunks.map((content, index) => ({
      chunkIndex: index,
      content,
      metadata: {
        source: fileName,
        chunkIndex: index,
        totalPages
      }
    }))
  };
};