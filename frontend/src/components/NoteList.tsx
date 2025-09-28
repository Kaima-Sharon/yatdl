import React from 'react';
import { Note } from '../types/Note';

interface NoteListProps {
  notes: Note[];
}

const NoteList: React.FC<NoteListProps> = ({ notes }) => {
  if (!notes.length) return <p>No notes yet</p>;

  return (
    <div>
      <h2>All Notes</h2>
      <ul>
        {notes.map(note => (
          <li key={note.id}>
            <p>{note.text}</p>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default NoteList;
