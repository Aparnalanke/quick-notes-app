"use client";

import { useState } from "react";

interface Note {
  id: number;
  title: string;
  content: string;
}

export default function NoteCard({ note }: { note: Note }) {
  const [editing, setEditing] = useState(false);
  const [title, setTitle] = useState(note.title);
  const [content, setContent] = useState(note.content);

  async function deleteNote() {
    await fetch(`http://localhost:5000/api/notes/${note.id}`, {
      method: "DELETE",
    });

    window.location.reload();
  }

  async function updateNote() {
    await fetch(`http://localhost:5000/api/notes/${note.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title, content }),
    });

    window.location.reload();
  }

  if (editing) {
    return (
      <div style={{ border: "1px solid black", marginBottom: 10, padding: 10 }}>
        <input value={title} onChange={(e) => setTitle(e.target.value)} />
        <textarea value={content} onChange={(e) => setContent(e.target.value)} />
        <button onClick={updateNote}>Save</button>
        <button onClick={() => setEditing(false)}>Cancel</button>
      </div>
    );
  }

  return (
    <div style={{ border: "1px solid black", marginBottom: 10, padding: 10 }}>
      <h3>{note.title}</h3>
      <p>{note.content}</p>
      <button onClick={() => setEditing(true)}>Edit</button>
      <button onClick={deleteNote}>Delete</button>
    </div>
  );
}
