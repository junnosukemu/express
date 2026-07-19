const { MongoClient } = require("mongodb");

async function connectToNotes(uri) {
  if (!uri) {
    throw new Error("MONGODB_URI が設定されていません。");
  }

  const client = new MongoClient(uri);
  await client.connect();

  return {
    client,
    collection: client.db("notes").collection("notes"),
  };
}

module.exports = { connectToNotes };
