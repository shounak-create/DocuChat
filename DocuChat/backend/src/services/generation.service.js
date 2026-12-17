
import gemini from "../config/gemini.js";

export const generateAnswer = async (query, retrievedChunks) => {
  if (!query?.trim()) {
    throw new Error("Question cannot be empty");
  }

  if (!retrievedChunks || retrievedChunks.length === 0) {
    return "I couldn't find relevant information in the uploaded documents.";
  }

  const context = retrievedChunks
    .map((chunk, index) => {
      return `Context ${index + 1}:\n${chunk.content}`;
    })
    .join("\n\n");

  const prompt = `
You are DocuChat, a document-based question-answering assistant.

Instructions:
- Answer using only the provided context.
- Do not use outside knowledge.
- Do not invent or assume information.
- If the answer is not available in the context,
  clearly say that you couldn't find it in the uploaded documents.
- Give a clear and concise answer.

Context:
${context}

Question:
${query}

Answer:
`;

  const response = await gemini.models.generateContent({
    model: process.env.GEMINI_MODEL,
    contents: prompt
  });

  const answer = response.text;

  if (!answer) {
    throw new Error("Gemini returned an empty response");
  }

  return answer;
};
