const express = require("express");
const Note = require("../models/Note");
const memoryStore = require("../store/memoryStore");

const router = express.Router();

function useMemoryStore() {
  return process.env.USE_MEMORY_DB === "true";
}

router.get("/", async (req, res) => {
  try {
    if (useMemoryStore()) {
      return res.json(memoryStore.findAll());
    }

    const notes = await Note.find().sort({ createdAt: -1 });
    res.json(notes);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch notes", error: error.message });
  }
});

router.post("/", async (req, res) => {
  try {
    const { title, content } = req.body;

    if (!title?.trim() || !content?.trim()) {
      return res.status(400).json({ message: "Title and content are required" });
    }

    if (useMemoryStore()) {
      const note = memoryStore.create({
        title: title.trim(),
        content: content.trim(),
      });
      return res.status(201).json(note);
    }

    const note = await Note.create({ title: title.trim(), content: content.trim() });
    res.status(201).json(note);
  } catch (error) {
    res.status(500).json({ message: "Failed to create note", error: error.message });
  }
});

router.delete("/:id", async (req, res) => {
  try {
    if (useMemoryStore()) {
      const note = memoryStore.remove(req.params.id);

      if (!note) {
        return res.status(404).json({ message: "Note not found" });
      }

      return res.json({ message: "Note deleted" });
    }

    const note = await Note.findByIdAndDelete(req.params.id);

    if (!note) {
      return res.status(404).json({ message: "Note not found" });
    }

    res.json({ message: "Note deleted" });
  } catch (error) {
    res.status(500).json({ message: "Failed to delete note", error: error.message });
  }
});

module.exports = router;
