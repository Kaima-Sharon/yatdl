import React, { useState } from 'react';

interface AddNoteProps {
  onAdd: (text: string) => void;
}

const AddNote: React.FC<AddNoteProps> = ({ onAdd }) => {
  const [text, setText] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!text.trim()) return;
    await onAdd(text);
    setText('');
  };

  return (
    <form onSubmit={handleSubmit}>
      <div>
        <label>Text</label>
        <textarea value={text} onChange={(e) => setText(e.target.value)} />
      </div>
      <button type="submit">Add Note</button>
    </form>
  );
};

export default AddNote;
