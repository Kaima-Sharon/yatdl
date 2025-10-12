import { GetAllNotes, AddNote } from './services/noteService';

// Mock the note service
jest.mock('./services/noteService', () => ({
  GetAllNotes: jest.fn(),
  AddNote: jest.fn(),
}));

describe('App TypeScript Logic', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('Note Management Logic', () => {
    it('should handle note fetching logic', async () => {
      const mockNotes = [
        { id: 1, text: 'Test note 1' },
        { id: 2, text: 'Test note 2' },
      ];

      (GetAllNotes as jest.Mock).mockResolvedValueOnce(mockNotes);

      const result = await GetAllNotes();
      expect(result).toEqual(mockNotes);
      expect(GetAllNotes).toHaveBeenCalledTimes(1);
    });

    it('should handle note addition logic', async () => {
      const newNote = { text: 'New note', status: '' };
      const createdNote = { id: 3, text: 'New note' };

      (AddNote as jest.Mock).mockResolvedValueOnce(createdNote);

      const result = await AddNote(newNote);
      expect(result).toEqual(createdNote);
      expect(AddNote).toHaveBeenCalledWith(newNote);
    });

    it('should handle empty notes array', async () => {
      (GetAllNotes as jest.Mock).mockResolvedValueOnce([]);

      const result = await GetAllNotes();
      expect(result).toEqual([]);
      expect(Array.isArray(result)).toBe(true);
    });

    it('should handle note data validation', () => {
      const validNote = { id: 1, text: 'Valid note' };
      const invalidNote = { id: 'invalid', text: '' };

      // Test valid note structure
      expect(typeof validNote.id).toBe('number');
      expect(typeof validNote.text).toBe('string');
      expect(validNote.text.length).toBeGreaterThan(0);

      // Test invalid note structure
      expect(typeof invalidNote.id).not.toBe('number');
      expect(invalidNote.text.length).toBe(0);
    });
  });

  describe('State Management Logic', () => {
    it('should handle note state updates', () => {
      const initialNotes = [
        { id: 1, text: 'Note 1' },
        { id: 2, text: 'Note 2' },
      ];

      const newNote = { id: 3, text: 'Note 3' };
      const updatedNotes = [...initialNotes, newNote];

      expect(updatedNotes).toHaveLength(3);
      expect(updatedNotes[2]).toEqual(newNote);
      expect(updatedNotes).toContainEqual(newNote);
    });

    it('should handle note filtering logic', () => {
      const notes = [
        { id: 1, text: 'Important note' },
        { id: 2, text: 'Regular note' },
        { id: 3, text: 'Another important note' },
      ];

      const importantNotes = notes.filter(note => 
        note.text.toLowerCase().includes('important')
      );

      expect(importantNotes).toHaveLength(2);
      expect(importantNotes[0].text).toContain('Important');
      expect(importantNotes[1].text).toContain('important');
    });

    it('should handle note sorting logic', () => {
      const notes = [
        { id: 3, text: 'Third note' },
        { id: 1, text: 'First note' },
        { id: 2, text: 'Second note' },
      ];

      const sortedById = notes.sort((a, b) => a.id - b.id);
      const sortedByText = notes.sort((a, b) => a.text.localeCompare(b.text));

      expect(sortedById[0].id).toBe(1);
      expect(sortedById[1].id).toBe(2);
      expect(sortedById[2].id).toBe(3);

      expect(sortedByText[0].text).toBe('First note');
      expect(sortedByText[1].text).toBe('Second note');
      expect(sortedByText[2].text).toBe('Third note');
    });
  });

  describe('Error Handling Logic', () => {
    it('should handle API errors gracefully', async () => {
      const error = new Error('API Error');
      (GetAllNotes as jest.Mock).mockRejectedValueOnce(error);

      try {
        await GetAllNotes();
      } catch (err: unknown) {
        if (err instanceof Error) {
          expect(err.message).toBe('API Error');
        } else {
          // If it's not an Error, fail the test
          throw new Error('Caught value is not an Error instance');
        }
      }
    });

    it('should handle network timeout logic', async () => {
      const timeoutError = new Error('Request timeout');
      (AddNote as jest.Mock).mockRejectedValueOnce(timeoutError);

      try {
        await AddNote({ text: 'Test note', status: '' });
      } catch (err: unknown) {
        if (err instanceof Error) {
          expect(err.message).toBe('Request timeout');
        } else {
          throw new Error('Caught value is not an Error instance');
        }
      }
    });
  });
});
