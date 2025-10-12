import React, { useState, useEffect } from 'react';
import AddNoteSpr2 from './components/AddNote';
import NoteList from './components/NoteList';
import Instructions from './components/Instructions';
import { GetAllNotes, AddNote } from './services/noteService';
import { Note } from './types/Note';
import DateDisplay from './components/DateDisplay';

const App: React.FC = () => {
  const [notes, setNotes] = useState<Note[]>([]);

  useEffect(() => {
    const fetchNotes = async () => {
      const fetched = await GetAllNotes();
      setNotes(fetched);
    };
    fetchNotes();
  }, []);

  const handleAddNote = async (text: string) => {
    const newNote = await AddNote({ text, status: 'not started' });
    setNotes((prev) => [...prev, newNote]); // update immediately
  };

  const handleNoteUpdate = async () => {
    const fetched = await GetAllNotes();
    setNotes(fetched);
  };

  return (
    <div className="App">
      <h1>TODO Notes Application</h1>
      <Instructions />     {/* used to show instructions on startup */}
      <DateDisplay />
      <AddNoteSpr2 onAdd={handleAddNote} />
      <NoteList notes={notes} onNoteUpdate={handleNoteUpdate} />
    </div>
  );
};

export default App;
