"use client";

import { useState, useEffect } from "react";
import "./notes.css";

type Note = {
  id: number;
  content: string;
};

export default function NotesPage() {
  const [notes, setNotes] = useState<Note[]>([]);
  const [input, setInput] = useState("");
  const [editingId, setEditingId] = useState<number | null>(null);

  const fetchNotes = async () => {
    const res = await fetch("http://localhost:5000/api/notes");
    const data = await res.json();
    setNotes(data);
  };

  useEffect(() => {
    fetchNotes();
  }, []);

  const handleSubmit = async () => {
    if (input.trim() === "") return;

    if (editingId !== null) {
      await fetch(`http://localhost:5000/api/notes/${editingId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ content: input }),
      });

      setInput("");
      setEditingId(null);
      fetchNotes();
      return;
    }

    await fetch("http://localhost:5000/api/notes", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ content: input }),
    });

    setInput("");
    fetchNotes();
  };

  const deleteNote = async (id: number) => {
    await fetch(`http://localhost:5000/api/notes/${id}`, {
      method: "DELETE",
    });

    fetchNotes();
  };

  const editNote = (note: Note) => {
    setEditingId(note.id);
    setInput(note.content);
  };

  return (
    <div className="notes-container">
      <h1>My Notes</h1>

      <textarea
        className="note-input"
        placeholder="Write your note..."
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />

      <button className="add-btn" onClick={handleSubmit}>
        {editingId ? "Update Note" : "Add Note"}
      </button>

      <div className="notes-list">
        {notes.map((note) => (
          <div className="note-card" key={note.id}>
            <p className="note-text">{note.content}</p>

            <div className="note-actions">
              <button className="edit-btn" onClick={() => editNote(note)}>
                Edit
              </button>
              <button
                className="delete-btn"
                onClick={() => deleteNote(note.id)}
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
