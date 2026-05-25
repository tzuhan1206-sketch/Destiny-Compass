import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import app from "./src/api-app";

async function startServer() {
  const PORT = 3000;

  // Vite development integration
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    // Serve static files in production
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`[命理小羅盤] 伺服器已啟動於 http://localhost:${PORT}`);
  });
}

startServer();
