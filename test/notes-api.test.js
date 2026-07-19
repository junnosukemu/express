const test = require("node:test");
const assert = require("node:assert/strict");

const { createApp } = require("../app");

async function request(app, path) {
  const server = app.listen(0);
  await new Promise((resolve) => server.once("listening", resolve));

  try {
    const { port } = server.address();
    return await fetch(`http://127.0.0.1:${port}${path}`);
  } finally {
    await new Promise((resolve, reject) => {
      server.close((error) => (error ? reject(error) : resolve()));
    });
  }
}

test("GET /notes_from_b returns the notes stored in MongoDB", async () => {
  const notes = [
    { _id: "1", name: "Alice", mail: "alice@example.com", tel: "1111" },
    { _id: "2", name: "Bob", mail: "bob@example.com", tel: "4444" },
  ];
  const app = createApp({
    notesRepository: {
      findAll: async () => notes,
    },
  });

  const response = await request(app, "/notes_from_b");

  assert.equal(response.status, 200);
  assert.deepEqual(await response.json(), notes);
});

test("GET /notes_from_b returns a readable JSON error when MongoDB fails", async () => {
  const app = createApp({
    notesRepository: {
      findAll: async () => {
        throw new Error("connection failed");
      },
    },
  });

  const response = await request(app, "/notes_from_b");

  assert.equal(response.status, 500);
  assert.deepEqual(await response.json(), {
    error: "データを取得できませんでした。時間をおいて再度お試しください。",
  });
});
