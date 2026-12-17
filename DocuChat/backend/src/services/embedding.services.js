
import gemini from "../config/gemini.js";

export const generateDocumentEmbedding = async (
  content,
  fileName
) => {
  const formattedContent =
    `title: ${fileName} | text: ${content}`;

  const response = await gemini.models.embedContent({
    model: process.env.GEMINI_EMBEDDING_MODEL,
    
    contents: formattedContent,
    config: {
      outputDimensionality: 768
    }
  });

  const embedding = response.embeddings?.[0]?.values;

  if (!embedding || embedding.length !== 768) {
    throw new Error("Invalid embedding returned by Gemini");
  }

  return embedding;
};

export const generateQueryEmbedding = async (query) => {
  const formattedQuery =
    `task: search result | query: ${query}`;

  const response = await gemini.models.embedContent({
    model: process.env.GEMINI_EMBEDDING_MODEL,
    contents: formattedQuery,
    config: {
      outputDimensionality: 768
    }
  });

  const embedding = response.embeddings?.[0]?.values;

  if (!embedding || embedding.length !== 768) {
    throw new Error("Invalid query embedding generated");
  }

  return embedding;
};