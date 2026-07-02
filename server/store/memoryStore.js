const notes = [];
let nextId = 1;

function sortByNewest(a, b) {
  return new Date(b.createdAt) - new Date(a.createdAt);
}

function findAll() {
  return [...notes].sort(sortByNewest);
}

function create({ title, content }) {
  const note = {
    _id: String(nextId++),
    title,
    content,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };

  notes.unshift(note);
  return note;
}

function remove(id) {
  const index = notes.findIndex((note) => note._id === id);

  if (index === -1) {
    return null;
  }

  const [deleted] = notes.splice(index, 1);
  return deleted;
}

module.exports = {
  findAll,
  create,
  remove,
};
