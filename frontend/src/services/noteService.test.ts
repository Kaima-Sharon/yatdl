import { getAllNotes, getNote, addNote, updateNote } from './noteService';
import { Note } from '../types/Note';

// Mock fetch globally
global.fetch = jest.fn();

describe('noteService', () => {
  beforeEach(() => {
    (fetch as jest.Mock).mockClear();
  });

  describe('getAllNotes', () => {
    it('should fetch all notes successfully', async () => {
      const mockNotes: Note[] = [
        { id: 1, text: 'Test note 1' },
        { id: 2, text: 'Test note 2' },
      ];

      (fetch as jest.Mock).mockResolvedValueOnce({
        ok: true,
        json: async () => mockNotes,
      });

      const result = await getAllNotes();
      expect(result).toEqual(mockNotes);
      expect(fetch).toHaveBeenCalledWith('/api/notes/all');
    });

    it('should return empty array on error', async () => {
      (fetch as jest.Mock).mockRejectedValueOnce(new Error('Network error'));

      const result = await getAllNotes();
      expect(result).toEqual([]);
    });

    it('should handle HTTP error responses', async () => {
      (fetch as jest.Mock).mockResolvedValueOnce({
        ok: false,
        status: 500,
      });

      const result = await getAllNotes();
      expect(result).toEqual([]);
    });
  });

  describe('getNote', () => {
    it('should fetch a single note successfully', async () => {
      const mockNote: Note = { id: 1, text: 'Test note' };

      (fetch as jest.Mock).mockResolvedValueOnce({
        ok: true,
        json: async () => mockNote,
      });

      const result = await getNote(1);
      expect(result).toEqual(mockNote);
      expect(fetch).toHaveBeenCalledWith('/api/notes/get/1');
    });

    it('should throw error on network failure', async () => {
      (fetch as jest.Mock).mockRejectedValueOnce(new Error('Network error'));

      await expect(getNote(1)).rejects.toThrow('Network error');
    });
  });

  describe('addNote', () => {
    it('should add a new note successfully', async () => {
      const newNote = { text: 'New note' };
      const createdNote: Note = { id: 1, text: 'New note' };

      (fetch as jest.Mock).mockResolvedValueOnce({
        ok: true,
        json: async () => createdNote,
      });

      const result = await addNote(newNote);
      expect(result).toEqual(createdNote);
      expect(fetch).toHaveBeenCalledWith('/api/notes/add', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(newNote),
      });
    });

    it('should throw error on failure', async () => {
      const newNote = { text: 'New note' };
      (fetch as jest.Mock).mockRejectedValueOnce(new Error('Network error'));

      await expect(addNote(newNote)).rejects.toThrow('Network error');
    });
  });

  describe('updateNote', () => {
    it('should update a note successfully', async () => {
      const updatedNote: Note = { id: 1, text: 'Updated note' };

      (fetch as jest.Mock).mockResolvedValueOnce({
        ok: true,
        json: async () => updatedNote,
      });

      const result = await updateNote(updatedNote);
      expect(result).toEqual(updatedNote);
      expect(fetch).toHaveBeenCalledWith('/api/notes/update', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(updatedNote),
      });
    });

    it('should throw error on failure', async () => {
      const updatedNote: Note = { id: 1, text: 'Updated note' };
      (fetch as jest.Mock).mockRejectedValueOnce(new Error('Network error'));

      await expect(updateNote(updatedNote)).rejects.toThrow('Network error');
    });
  });
});
