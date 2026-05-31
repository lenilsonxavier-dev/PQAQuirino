import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import dotenv from "dotenv";

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API endpoints - Mocking responses for stability and zero-cost
  app.post("/api/chat", async (req, res) => {
    const { prompt } = req.body;
    // Simple logic-based responses instead of AI API
    const responseText = "Olá amiguinho(a)! Eu sou uma obra de arte e fico muito feliz em te conhecer. Vamos descobrir o Brasil juntos?";
    res.json({ text: responseText });
  });

  app.post("/api/quiz", async (req, res) => {
      // Return predefined quizzes based on artwork
      res.json({ 
          questions: [
              { question: "Qual é a cor principal desta obra?", options: ["Verde", "Azul", "Amarelo"], answer: 0 },
              { question: "Quem é o autor(a)?", options: ["Tarsila", "Portinari", "Da Vinci"], answer: 0 }
          ] 
      });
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
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
