import React, { useState, useEffect } from 'react';
import AddNote from './components/AddNote';
import NoteList from './components/NoteList';
import Instructions from './components/Instructions';
import { getAllNotes, addNote } from './services/noteService';
import { Note } from './types/Note';
import DateDisplay from './components/DateDisplay';

const App: React.FC = () => {
  const [notes, setNotes] = useState<Note[]>([]);

  useEffect(() => {
    const fetchNotes = async () => {
      const fetched = await getAllNotes();
      setNotes(fetched);
    };
    fetchNotes();
  }, []);

  const handleAddNote = async (text: string) => {
    const newNote = await addNote({ text });
    setNotes((prev) => [...prev, newNote]); // update immediately
  };

  return (
    <div className="App">
      <h1>TODO Notes Application</h1>
      <Instructions />     {/* used to show instructions on startup */}
      <DateDisplay />
      <AddNote onAdd={handleAddNote} />
      <NoteList notes={notes} />
    </div>
  );
};

export default App;
