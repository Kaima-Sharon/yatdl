import React from 'react';
import { Note } from '../types/Note';
import { updateNote } from '../services/noteService';

interface NoteListProps {
  notes: Note[];
  onNoteUpdate: () => void;
}

const NoteList: React.FC<NoteListProps> = ({ notes, onNoteUpdate }) => {
  const handleStatusChange = async (note: Note, newStatus: string) => {
    try {
      console.log('Updating note:', note, 'with new status:', newStatus);
      const updatedNote = {
        id: note.id,
        text: note.text,
        status: newStatus
      };
      console.log('Sending update:', updatedNote);
      await updateNote(updatedNote);
      onNoteUpdate();
    } catch (error) {
      console.error('Error updating note status:', error);
      alert('Failed to update note status. Please try again.');
    }
  };

  if (!notes.length) return <p>No notes yet</p>;

  return (
    <div>
      <h2>All Notes</h2>
      <ul>
        {notes.map(note => (
          <li key={note.id}>
            <p>{note.text}</p>
            <div>
              <span>Status: </span>
              <select
                value={note.status || 'not started'}
                onChange={(e) => handleStatusChange(note, e.target.value)}
              >
                <option value="not started">Not Started</option>
                <option value="in progress">In Progress</option>
                <option value="completed">Completed</option>
              </select>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default NoteList;
