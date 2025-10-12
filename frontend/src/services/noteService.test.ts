import { GetAllNotes, GetNote, AddNote, UpdateNote } from './noteService';
import { Note } from '../types/Note';

// Mock fetch globally
global.fetch = jest.fn();

describe('noteService', () => {
  beforeEach(() => {
    (fetch as jest.Mock).mockClear();
  });

  describe('GetAllNotes', () => {
    it('should fetch all notes successfully', async () => {
      const mockNotes: Note[] = [
        {
          id: 1, text: 'Test note 1',
          status: ''
        },
        {
          id: 2, text: 'Test note 2',
          status: ''
        },
      ];

      (fetch as jest.Mock).mockResolvedValueOnce({
        ok: true,
        json: async () => mockNotes,
      });

      const result = await GetAllNotes();
      expect(result).toEqual(mockNotes);
      expect(fetch).toHaveBeenCalledWith('/api/notes/all');
    });

    it('should return empty array on error', async () => {
      (fetch as jest.Mock).mockRejectedValueOnce(new Error('Network error'));

      const result = await GetAllNotes();
      expect(result).toEqual([]);
    });

    it('should handle HTTP error responses', async () => {
      (fetch as jest.Mock).mockResolvedValueOnce({
        ok: false,
        status: 500,
      });

      const result = await GetAllNotes();
      expect(result).toEqual([]);
    });
  });

  describe('GetNote', () => {
    it('should fetch a single note successfully', async () => {
      const mockNote: Note = {
        id: 1, text: 'Test note',
        status: ''
      };

      (fetch as jest.Mock).mockResolvedValueOnce({
        ok: true,
        json: async () => mockNote,
      });

      const result = await GetNote(1);
      expect(result).toEqual(mockNote);
      expect(fetch).toHaveBeenCalledWith('/api/notes/get/1');
    });

    it('should throw error on network failure', async () => {
      (fetch as jest.Mock).mockRejectedValueOnce(new Error('Network error'));

      await expect(GetNote(1)).rejects.toThrow('Network error');
    });
  });

  describe('AddNote', () => {
    it('should add a new note successfully', async () => {
      const newNote = { text: 'New note', status: '' };
      const createdNote: Note = {
        id: 1, text: 'New note',
        status: ''
      };

      (fetch as jest.Mock).mockResolvedValueOnce({
        ok: true,
        json: async () => createdNote,
      });

      const result = await AddNote(newNote);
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
      const newNote = { text: 'New note', status: '' };
      (fetch as jest.Mock).mockRejectedValueOnce(new Error('Network error'));

      await expect(AddNote(newNote)).rejects.toThrow('Network error');
    });
  });

  describe('UpdateNote', () => {
    it('should update a note successfully', async () => {
      const updatedNote: Note = {
        id: 1, text: 'Updated note',
        status: ''
      };

      (fetch as jest.Mock).mockResolvedValueOnce({
        ok: true,
        json: async () => updatedNote,
      });

      const result = await UpdateNote(updatedNote);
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
      const updatedNote: Note = {
        id: 1, text: 'Updated note',
        status: ''
      };
      (fetch as jest.Mock).mockRejectedValueOnce(new Error('Network error'));

      await expect(UpdateNote(updatedNote)).rejects.toThrow('Network error');
    });
  });
});
