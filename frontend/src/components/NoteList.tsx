import React, { useState } from 'react';
import { Note } from '../types/Note';
import { UpdateNote } from '../services/noteService';

interface NoteListProps {
  notes: Note[];
  onNoteUpdate: () => void;
}

const NoteList: React.FC<NoteListProps> = ({ notes, onNoteUpdate }) => {
  const [filterStatus, setFilterStatus] = useState<string>('all');

  const handleStatusChange = async (note: Note, newStatus: string) => {
    try {
      console.log('Updating note:', note, 'with new status:', newStatus);
      const updatedNote = {
        id: note.id,
        text: note.text,
        status: newStatus
      };
      console.log('Sending update:', updatedNote);
      await UpdateNote(updatedNote);
      onNoteUpdate();
    } catch (error) {
      console.error('Error updating note status:', error);
      alert('Failed to update note status. Please try again.');
    }
  };

  const filteredNotes = filterStatus === 'all'
    ? notes
    : notes.filter(note => note.status === filterStatus);

  if (!notes.length) return <p>No notes yet</p>;

  return (
    <div>
      <h2>All Notes</h2>
      <div>
        <label>Filter by Status: </label>
        <select
          value={filterStatus}
          onChange={(e) => setFilterStatus(e.target.value)}
        >
          <option value="all">All</option>
          <option value="not started">Not Started</option>
          <option value="in progress">In Progress</option>
          <option value="completed">Completed</option>
        </select>
      </div>
      <ul>
        {filteredNotes.map(note => (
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
      {filteredNotes.length === 0 && notes.length > 0 && (
        <p>No notes with status: {filterStatus}</p>
      )}
    </div>
  );
};

export default NoteList;
