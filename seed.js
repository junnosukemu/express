require("dotenv").config();

const { connectToNotes } = require("./lib/mongo");

const sampleNotes = [
  { name: "Alice", mail: "alice@example.com", tel: "1111" },
  { name: "Bob", mail: "bob@example.com", tel: "4444" },
  { name: "Charlie", mail: "charlie@example.com", tel: "5555" },
  { name: "David", mail: "david@example.com", tel: "6666" },
  { name: "Eve", mail: "eve@example.com", tel: "7777" },
];

async function seed() {
  const { client, collection } = await connectToNotes(process.env.MONGODB_URI);

  try {
    for (const note of sampleNotes) {
      await collection.updateOne(
        { name: note.name },
        { $set: note },
        { upsert: true },
      );
    }

    console.log(`${sampleNotes.length}件のサンプルデータを登録しました。`);
  } finally {
    await client.close();
  }
}

seed().catch((error) => {
  console.error("サンプルデータを登録できませんでした:", error.message);
  process.exitCode = 1;
});
