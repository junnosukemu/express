const express = require("express");
const cors = require("cors");

function createApp({ notesRepository }) {
  const app = express();

  app.use(cors());

  app.get("/notes_from_b", async (req, res, next) => {
    try {
      res.json(await notesRepository.findAll());
    } catch (error) {
      next(error);
    }
  });

  app.use((error, req, res, next) => {
    res.status(500).json({
      error: "データを取得できませんでした。時間をおいて再度お試しください。",
    });
  });

  return app;
}

module.exports = { createApp };
