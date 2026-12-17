
import chromaClient from "../config/croma.js";

const COLLECTION_NAME = "docuchat_documents";

export const getDocumentCollection = async () => {
  const collection = await chromaClient.getOrCreateCollection({
    name: COLLECTION_NAME,
    metadata: {
      "hnsw:space": "cosine"
    }
  });

  return collection;
};
