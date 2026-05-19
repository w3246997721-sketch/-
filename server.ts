import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Gemini Setup
  const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY || "",
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      }
    }
  });

  // API Routes
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok", theme: "Sanxingdui" });
  });

  // Mysterious ancient prophecy generator
  app.post("/api/mystic-echo", async (req, res) => {
    try {
      const { songTitle, artist } = req.body;
      const prompt = `Based on the song "${songTitle}" by ${artist}, write a short, mysterious 1-sentence ancient Shu prophecy as if it were whispered by a Sanxingdui bronze mask. Use evocative, artistic language.`;
      
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: prompt,
      });

      res.json({ prophecy: response.text });
    } catch (error) {
      console.error("Mystic Echo Error:", error);
      res.status(500).json({ error: "The ancestors are silent." });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Ancient Shu Melodies server running on http://localhost:${PORT}`);
  });
}

startServer();
