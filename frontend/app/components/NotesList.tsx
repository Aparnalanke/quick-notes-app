"use client";

import NoteCard from "./NoteCard";

interface Note {
  id: number;
  title: string;
  content: string;
}

export default function NotesList({ notes }: { notes: Note[] }) {
  return (
    <div>
      {notes.map((note) => (
        <NoteCard key={note.id} note={note} />
      ))}
    </div>
  );
}
