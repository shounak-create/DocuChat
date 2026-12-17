import "dotenv/config";

import {
  generateDocumentEmbedding
} from "../services/embedding.services.js";

async function testEmbedding() {
  try {
    const vector = await generateDocumentEmbedding(
      "Employees receive 20 annual leave days per year.",
      "test-document.pdf"
    );

    console.log("Embedding generated successfully");
    console.log("Dimensions:", vector.length);
    console.log("First 5 values:", vector.slice(0, 5));

  } catch (error) {
    console.error("Embedding failed:", error.message);
  }
}

testEmbedding();