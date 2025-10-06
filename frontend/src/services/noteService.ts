import { Note } from '../types/Note';

//const API_URL = process.env.NODE_ENV === 'development' ? 'http://localhost:8080/api/notes' : '/api/notes';
const apiUrl = '/api/notes';
console.log('API_URL:', apiUrl);  // Log the API URL

export const GetAllNotes = async (): Promise<Note[]> => {
  console.log('Fetching all notes from:', `/api/notes/all`);  // Log the full endpoint
  try {
    const response = await fetch(`/api/notes/all`);
    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }
    const data = await response.json();
    console.log('API response:', data); // Log the response data
    return data;
  } catch (error) {
    console.error('Error fetching notes:', error);
    return [];
  }
};

export const GetNote = async (id: number): Promise<Note> => {
  console.log(`Fetching note with id ${id} from:`, `${apiUrl}/get/${id}`);  // Log the full endpoint
  try {
    const response = await fetch(`${apiUrl}/get/${id}`);
    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error fetching note:', error);
    throw error;
  }
};

export const AddNote = async (note: Omit<Note, 'id'>): Promise<Note> => {
  console.log('Adding note to:', `${apiUrl}/add`, note);  // Log the full endpoint and note data
  try {
    const response = await fetch(`${apiUrl}/add`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(note),
    });
    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error adding note:', error);
    throw error;
  }
};

export const UpdateNote = async (note: Note): Promise<Note> => {
  console.log('Updating note at:', `${apiUrl}/update`, note);  // Log the full endpoint and note data
  try {
    const response = await fetch(`${apiUrl}/update`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(note),
    });
    console.log('Update response status:', response.status);

    // Get the raw response text first
    const responseText = await response.text();
    console.log('Raw response text:', responseText);

    if (!response.ok) {
      console.error('Update failed with response:', responseText);
      throw new Error(`HTTP error! Status: ${response.status}, Message: ${responseText}`);
    }

    // Try to parse as JSON
    try {
      const data = JSON.parse(responseText);
      console.log('Update successful:', data);
      return data;
    } catch (parseError) {
      console.error('Failed to parse response as JSON:', parseError);
      throw new Error(`Invalid JSON response: ${responseText}`);
    }
  } catch (error) {
    console.error('Error updating note:', error);
    throw error;
  }
};