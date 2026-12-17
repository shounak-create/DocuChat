
import { randomUUID } from "node:crypto";

import { generateDocumentEmbedding } from "./embedding.services.js";
import { getDocumentCollection } from "./vectorStore.service.js";

export const storeDocumentChunks = async (chunks, fileName) => {
  if (!chunks || chunks.length === 0) {
    throw new Error("No document chunks provided for storage");
  }

  const collection = await getDocumentCollection();

  const ids = [];
  const embeddings = [];
  const documents = [];
  const metadatas = [];

  // Generate an embedding for every document chunk
  for (const chunk of chunks) {
    const embedding = await generateDocumentEmbedding(
      chunk.content,
      fileName
    );

    if (!embedding || embedding.length !== 768) {
      throw new Error(
        `Invalid embedding generated for chunk ${chunk.chunkIndex}`
      );
    }

    ids.push(randomUUID());
    embeddings.push(embedding);
    documents.push(chunk.content);

    metadatas.push({
      source: fileName,
      chunkIndex: chunk.chunkIndex
    });
  }

  console.log("Embeddings generated:", embeddings.length);
  console.log("Saving embeddings to ChromaDB...");

  // Store vectors, original text, and metadata
  await collection.add({
    ids,
    embeddings,
    documents,
    metadatas
  });

  console.log("Embeddings submitted successfully.");

  // Retrieve the inserted records to verify storage
  const savedRecords = await collection.get({
    ids,
    include: ["documents", "metadatas", "embeddings"]
  });

  const verifiedCount = savedRecords.ids.length;

  const allIdsMatch = ids.every((id) =>
    savedRecords.ids.includes(id)
  );

  const allEmbeddingsValid =
    savedRecords.embeddings?.length === ids.length &&
    savedRecords.embeddings.every(
      (embedding) =>
        Array.isArray(embedding) && embedding.length === 768
    );

  const allDocumentsValid =
    savedRecords.documents?.length === ids.length &&
    savedRecords.documents.every(
      (document) => typeof document === "string" && document.length > 0
    );

  if (
    verifiedCount !== ids.length ||
    !allIdsMatch ||
    !allEmbeddingsValid ||
    !allDocumentsValid
  ) {
    throw new Error("ChromaDB storage verification failed");
  }

  console.log("ChromaDB verification successful!");
  console.log("Expected chunks:", ids.length);
  console.log("Retrieved chunks:", verifiedCount);
  console.log("Embedding dimensions:", 768);
  console.log("Documents verified:", allDocumentsValid);

  console.log(
    "First stored embedding (first 5 values):",
    savedRecords.embeddings[0].slice(0, 5)
  );

  return {
    storedChunks: verifiedCount,
    verified: true,
    embeddingDimensions: 768,
    collection: "docuchat_documents"
  };
};
