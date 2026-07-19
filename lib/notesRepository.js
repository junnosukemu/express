function createNotesRepository(collection) {
  return {
    findAll() {
      return collection.find({}).sort({ name: 1 }).toArray();
    },
  };
}

module.exports = { createNotesRepository };
