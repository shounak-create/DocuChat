
import { generateQueryEmbedding } from "./embedding.services.js";
import { getDocumentCollection } from "./vectorStore.service.js";

export const retrieveRelevantChunks = async (query, topK = 3) => {
  if (!query || !query.trim()) {
    throw new Error("Search query cannot be empty");
  }

  const queryEmbedding = await generateQueryEmbedding(query);

  const collection = await getDocumentCollection();

  const searchResults = await collection.query({
    queryEmbeddings: [queryEmbedding],
    nResults: topK,
    include: ["documents", "metadatas", "distances"]
  });

  // ChromaDB groups results by query.
  // Since we sent one query, read the first group.
  const ids = searchResults.ids?.[0] ?? [];
  const documents = searchResults.documents?.[0] ?? [];
  const metadatas = searchResults.metadatas?.[0] ?? [];
  const distances = searchResults.distances?.[0] ?? [];

  const results = ids.map((id, index) => ({
    id,
    content: documents[index],
    metadata: metadatas[index],
    distance: distances[index]
  }));

  return {
    query,
    resultCount: results.length,
    results
  };
};
