const express = require("express");
const cors = require("cors");
const app = express();
const port = 5000;

app.use(cors());
app.use(express.json());

let notes = [];

// GET all notes
app.get("/api/notes", (req, res) => {
  res.json(notes);
});

// POST new note
app.post("/api/notes", (req, res) => {
  const newNote = {
    id: Date.now(),
    title: req.body.title,
    content: req.body.content
  };
  notes.push(newNote);
  res.json(newNote);
});

// DELETE note
app.delete("/api/notes/:id", (req, res) => {
  const id = Number(req.params.id);
  notes = notes.filter(note => note.id !== id);
  res.json({ message: "Note deleted" });
});
app.put("/api/notes/:id", (req, res) => {
  const id = Number(req.params.id);
  const { title, content } = req.body;

  const note = notes.find((n) => n.id === id);
  if (!note) return res.status(404).json({ message: "Note not found" });

  note.title = title;
  note.content = content;

  res.json({ message: "Note updated", note });
});

app.listen(port, () => console.log(`API running on port ${port}`));
