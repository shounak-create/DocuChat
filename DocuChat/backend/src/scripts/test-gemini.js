
import "dotenv/config";
import { GoogleGenAI } from "@google/genai";

async function testGemini() {
  try {
    const apiKey = process.env.GEMINI_API_KEY;
    const model = process.env.GEMINI_MODEL || "gemini-3.8-flash";

    if (!apiKey) {
      throw new Error(
        "GEMINI_API_KEY is missing. Check your backend/.env file."
      );
    }

    console.log("Testing Gemini...");
    console.log("Model:", model);

    const gemini = new GoogleGenAI({ apiKey });

    const response = await gemini.models.generateContent({
      model,
      contents: "Reply with exactly: Gemini connection successful."
    });

    console.log("\nGemini response:", response.text);
    console.log("Gemini connection successful!");
  } catch (error) {
    console.error("\nGemini connection failed:", error.message);
    process.exitCode = 1;
  }
}

testGemini();
