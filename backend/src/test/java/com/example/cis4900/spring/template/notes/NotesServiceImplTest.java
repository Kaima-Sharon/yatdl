package com.example.cis4900.spring.template.notes;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;

import java.util.ArrayList;
import java.util.List;
import java.util.Optional;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.DisplayName;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.MockitoAnnotations;

import com.example.cis4900.spring.template.notes.dao.NotesDao;
import com.example.cis4900.spring.template.notes.models.Note;

public class NotesServiceImplTest {

    @Mock
    private NotesDao notesDao;

    @InjectMocks
    private NotesServiceImpl notesService;

    @BeforeEach
    public void setUp() {
        MockitoAnnotations.openMocks(this);
    }

    @Test
    @DisplayName("Should add note successfully")
    public void testAddNote_Success() {
        // Given
        Note newNote = new Note(1, "Test note");
        when(notesDao.save(newNote)).thenReturn(newNote);

        // When
        Note result = notesService.addNote(newNote);

        // Then
        assertNotNull(result);
        assertEquals(newNote, result);
        verify(notesDao, times(1)).save(newNote);
    }

    @Test
    @DisplayName("Should handle exception when adding note")
    public void testAddNote_WithException() {
        // Given
        Note newNote = new Note(1, "Test note");
        when(notesDao.save(newNote)).thenThrow(new RuntimeException("Database error"));

        // When
        Note result = notesService.addNote(newNote);

        // Then
        assertNull(result);
        verify(notesDao, times(1)).save(newNote);
    }

    @Test
    @DisplayName("Should get note successfully")
    public void testGetNote_Success() {
        // Given
        Note expectedNote = new Note(1, "Test note");
        when(notesDao.findById(1)).thenReturn(Optional.of(expectedNote));

        // When
        Note result = notesService.getNote(1);

        // Then
        assertNotNull(result);
        assertEquals(expectedNote, result);
        verify(notesDao, times(1)).findById(1);
    }

    @Test
    @DisplayName("Should handle get note when not found")
    public void testGetNote_NotFound() {
        // Given
        when(notesDao.findById(999)).thenReturn(Optional.empty());

        // When & Then
        assertThrows(RuntimeException.class, () -> notesService.getNote(999));
        verify(notesDao, times(1)).findById(999);
    }

    @Test
    @DisplayName("Should update note successfully")
    public void testUpdateNote_Success() {
        // Given
        Note updatedNote = new Note(1, "Updated note");
        when(notesDao.save(updatedNote)).thenReturn(updatedNote);

        // When
        Note result = notesService.updateNote(updatedNote);

        // Then
        assertNull(result); // Current implementation returns null
        verify(notesDao, times(1)).save(updatedNote);
    }

    @Test
    @DisplayName("Should handle exception when updating note")
    public void testUpdateNote_WithException() {
        // Given
        Note updatedNote = new Note(1, "Updated note");
        when(notesDao.save(updatedNote)).thenThrow(new RuntimeException("Database error"));

        // When
        Note result = notesService.updateNote(updatedNote);

        // Then
        assertNull(result);
        verify(notesDao, times(1)).save(updatedNote);
    }

    @Test
    @DisplayName("Should delete note successfully")
    public void testDeleteNote_Success() {
        // Given
        Integer id = 1;
        doNothing().when(notesDao).deleteById(id);

        // When
        String result = notesService.deleteNote(id);

        // Then
        assertEquals("Deleted", result);
        verify(notesDao, times(1)).deleteById(id);
    }

    @Test
    @DisplayName("Should handle exception when deleting note")
    public void testDeleteNote_WithException() {
        // Given
        Integer id = 1;
        doThrow(new RuntimeException("Database error")).when(notesDao).deleteById(id);

        // When
        String result = notesService.deleteNote(id);

        // Then
        assertEquals("Database error", result);
        verify(notesDao, times(1)).deleteById(id);
    }

    @Test
    @DisplayName("Should get all notes successfully")
    public void testAllNotes_Success() {
        // Given
        List<Note> expectedNotes = new ArrayList<>();
        expectedNotes.add(new Note(1, "Note 1"));
        expectedNotes.add(new Note(2, "Note 2"));
        when(notesDao.findAll()).thenReturn(expectedNotes);

        // When
        Iterable<Note> result = notesService.allNotes();

        // Then
        assertNotNull(result);
        assertEquals(expectedNotes, result);
        verify(notesDao, times(1)).findAll();
    }

    @Test
    @DisplayName("Should get empty notes list")
    public void testAllNotes_EmptyList() {
        // Given
        List<Note> emptyNotes = new ArrayList<>();
        when(notesDao.findAll()).thenReturn(emptyNotes);

        // When
        Iterable<Note> result = notesService.allNotes();

        // Then
        assertNotNull(result);
        assertEquals(emptyNotes, result);
        verify(notesDao, times(1)).findAll();
    }

    @Test
    @DisplayName("Should get count successfully")
    public void testCount_Success() {
        // Given
        Integer expectedCount = 5;
        when(notesDao.getCount()).thenReturn(expectedCount);

        // When
        Integer result = notesService.count();

        // Then
        assertNotNull(result);
        assertEquals(expectedCount, result);
        verify(notesDao, times(1)).getCount();
    }

    @Test
    @DisplayName("Should get zero count")
    public void testCount_Zero() {
        // Given
        when(notesDao.getCount()).thenReturn(0);

        // When
        Integer result = notesService.count();

        // Then
        assertNotNull(result);
        assertEquals(0, result);
        verify(notesDao, times(1)).getCount();
    }
}
