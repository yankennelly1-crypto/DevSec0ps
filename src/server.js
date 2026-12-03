import express from "express";

export const app = express();
const port = process.env.PORT || 3000;
const version = process.env.APP_VERSION || "dev";

export function addition(a, b) {
  return a + b;
}

app.get("/", (_req, res) => {
  res.json({ status: "ok", version });
});

app.get("/health", (_req, res) => {
  res.status(200).json({ status: "healthy" });
});

if (process.argv[1]?.endsWith("server.js")) {
  app.listen(port, () => {
    console.log(`Serveur démarré sur le port ${port} (version ${version})`);
  });
}
