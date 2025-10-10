package com.example.cis4900.spring.template.controllers;

import com.example.cis4900.spring.template.notes.NotesService;
import com.example.cis4900.spring.template.notes.models.Note;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.boot.test.mock.mockito.MockBean;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;

import java.util.ArrayList;
import java.util.List;

import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@WebMvcTest(NotesController.class)
class NotesControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @MockBean
    private NotesService notesService;

    @Autowired
    private ObjectMapper objectMapper;

    private Note testNote;

    @BeforeEach
    void setUp() {
        testNote = new Note(1, "Test note");
    }

    @Test
    void testAddNote_Success() throws Exception {
        // Given
        when(notesService.addNote(any(Note.class))).thenReturn(testNote);

        // When & Then
        mockMvc.perform(post("/api/notes/add")
                .contentType(MediaType.APPLICATION_JSON)
                .content(objectMapper.writeValueAsString(testNote)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.id").value(1))
                .andExpect(jsonPath("$.text").value("Test note"));

        verify(notesService, times(1)).addNote(any(Note.class));
    }

    @Test
    void testGetNote_Success() throws Exception {
        // Given
        when(notesService.getNote(1)).thenReturn(testNote);

        // When & Then
        mockMvc.perform(get("/api/notes/get/1"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.id").value(1))
                .andExpect(jsonPath("$.text").value("Test note"));

        verify(notesService, times(1)).getNote(1);
    }

    @Test
    void testGetNote_WithInvalidId() throws Exception {
        // Given
        when(notesService.getNote(999)).thenReturn(null);

        // When & Then
        mockMvc.perform(get("/api/notes/get/999"))
                .andExpect(status().isOk())
                .andExpect(content().string(""));

        verify(notesService, times(1)).getNote(999);
    }

    @Test
    void testUpdateNote_Success() throws Exception {
        // Given
        Note updatedNote = new Note(1, "Updated note");
        when(notesService.updateNote(any(Note.class))).thenReturn(updatedNote);

        // When & Then
        mockMvc.perform(put("/api/notes/update")
                .contentType(MediaType.APPLICATION_JSON)
                .content(objectMapper.writeValueAsString(updatedNote)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.id").value(1))
                .andExpect(jsonPath("$.text").value("Updated note"));

        verify(notesService, times(1)).updateNote(any(Note.class));
    }

    @Test
    void testDeleteNote_Success() throws Exception {
        // Given
        when(notesService.deleteNote(1)).thenReturn("Deleted");

        // When & Then
        mockMvc.perform(delete("/api/notes/delete/1"))
                .andExpect(status().isOk())
                .andExpect(content().string("Deleted"));

        verify(notesService, times(1)).deleteNote(1);
    }

    @Test
    void testAllNotes_Success() throws Exception {
        // Given
        List<Note> testNotes = new ArrayList<>();
        testNotes.add(new Note(1, "Note 1"));
        testNotes.add(new Note(2, "Note 2"));
        when(notesService.allNotes()).thenReturn(testNotes);

        // When & Then
        mockMvc.perform(get("/api/notes/all"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$").isArray())
                .andExpect(jsonPath("$.length()").value(2))
                .andExpect(jsonPath("$[0].id").value(1))
                .andExpect(jsonPath("$[0].text").value("Note 1"))
                .andExpect(jsonPath("$[1].id").value(2))
                .andExpect(jsonPath("$[1].text").value("Note 2"));

        verify(notesService, times(1)).allNotes();
    }

    @Test
    void testAllNotes_EmptyList() throws Exception {
        // Given
        List<Note> emptyNotes = new ArrayList<>();
        when(notesService.allNotes()).thenReturn(emptyNotes);

        // When & Then
        mockMvc.perform(get("/api/notes/all"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$").isArray())
                .andExpect(jsonPath("$.length()").value(0));

        verify(notesService, times(1)).allNotes();
    }

    @Test
    void testCount_Success() throws Exception {
        // Given
        when(notesService.count()).thenReturn(5);

        // When & Then
        mockMvc.perform(get("/api/notes/count"))
                .andExpect(status().isOk())
                .andExpect(content().string("5"));

        verify(notesService, times(1)).count();
    }

    @Test
    void testCount_Zero() throws Exception {
        // Given
        when(notesService.count()).thenReturn(0);

        // When & Then
        mockMvc.perform(get("/api/notes/count"))
                .andExpect(status().isOk())
                .andExpect(content().string("0"));

        verify(notesService, times(1)).count();
    }

    @Test
    void testAddNote_InvalidJson() throws Exception {
        // When & Then
        mockMvc.perform(post("/api/notes/add")
                .contentType(MediaType.APPLICATION_JSON)
                .content("invalid json"))
                .andExpect(status().isBadRequest());
    }
}
