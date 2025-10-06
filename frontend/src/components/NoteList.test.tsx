import React from 'react';
import { render, screen } from '@testing-library/react';
import NoteList from './NoteList';
import { Note } from '../types/Note';

describe('NoteList', () => {
  const mockNotes: Note[] = [
    { id: 1, text: 'First note' },
    { id: 2, text: 'Second note' },
    { id: 3, text: 'Third note' },
  ];

  it('renders empty state when no notes', () => {
    render(<NoteList notes={[]} />);
    expect(screen.getByText('No notes yet')).toBeInTheDocument();
  });

  it('renders all notes when notes are provided', () => {
    render(<NoteList notes={mockNotes} />);
    
    expect(screen.getByText('All Notes')).toBeInTheDocument();
    expect(screen.getByText('First note')).toBeInTheDocument();
    expect(screen.getByText('Second note')).toBeInTheDocument();
    expect(screen.getByText('Third note')).toBeInTheDocument();
  });

  it('renders correct number of list items', () => {
    render(<NoteList notes={mockNotes} />);
    
    const listItems = screen.getAllByRole('listitem');
    expect(listItems).toHaveLength(3);
  });

  it('renders single note correctly', () => {
    const singleNote: Note[] = [{ id: 1, text: 'Single note' }];
    render(<NoteList notes={singleNote} />);
    
    expect(screen.getByText('All Notes')).toBeInTheDocument();
    expect(screen.getByText('Single note')).toBeInTheDocument();
    expect(screen.getAllByRole('listitem')).toHaveLength(1);
  });

  it('uses correct keys for list items', () => {
    render(<NoteList notes={mockNotes} />);
    
    // Check that each note text appears exactly once (no duplicates from key issues)
    expect(screen.getAllByText('First note')).toHaveLength(1);
    expect(screen.getAllByText('Second note')).toHaveLength(1);
    expect(screen.getAllByText('Third note')).toHaveLength(1);
  });
});
