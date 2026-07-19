require("dotenv").config();

const { createApp } = require("./app");
const { connectToNotes } = require("./lib/mongo");
const { createNotesRepository } = require("./lib/notesRepository");

const port = Number(process.env.PORT || 30000);

async function start() {
  const { client, collection } = await connectToNotes(process.env.MONGODB_URI);
  const app = createApp({
    notesRepository: createNotesRepository(collection),
  });
  const server = app.listen(port, () => {
    console.log(`API server is running at http://localhost:${port}`);
  });

  async function shutdown() {
    server.close(async () => {
      await client.close();
      process.exit(0);
    });
  }

  process.on("SIGINT", shutdown);
  process.on("SIGTERM", shutdown);
}

start().catch((error) => {
  console.error("API server could not start:", error.message);
  process.exitCode = 1;
});
