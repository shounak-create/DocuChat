export const chunkText = (
  text,
  chunkSize = 1000,
  overlap = 200
) => {
  if (chunkSize <= 0 || overlap < 0 || overlap >= chunkSize) {
    throw new Error("Invalid chunk size or overlap");
  }

  const chunks = [];

  let start = 0;

  while (start < text.length) {
    const end = Math.min(start + chunkSize, text.length);

    const content = text.slice(start, end).trim();

    if (content) {
      chunks.push(content);
    }

    start += chunkSize - overlap;
  }

  return chunks;
};