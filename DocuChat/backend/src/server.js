import "dotenv/config";
import express from "express";
import cors from "cors";
import chromaClient from "./config/croma.js";
import documentRoutes from "./routes/document.routes.js";
import retrievalRoutes from "./routes/retrieval.routes.js";
import chatRoutes from "./routes/chat.routes.js";


const app = express();

app.use(cors({
  origin: process.env.CLIENT_URL,
}));

app.use(express.json());

app.get("/api/health", async (req, res) => {
  try {
    await chromaClient.heartbeat();
    
    res.status(200).json({
      success: true,
      message: "DocuChat backend is running",
      services: {
        express: "connected",
        chroma: "connected",
        gemini: process.env.GEMINI_API_KEY ? "configured" : "missing",
      },
    });
  } catch (error) {
    res.status(503).json({
      success: false,
      message: "ChromaDB connection failed",
    });
  }
});


app.use("/api/documents", documentRoutes);
app.use("/api/retrieval", retrievalRoutes);
app.use("/api/chat", chatRoutes);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`DocuChat server running on port ${PORT}`);
});