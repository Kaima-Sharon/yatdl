// Test utilities focused on TypeScript logic testing

// Mock data creation utilities
export const CreateMockNote = (overrides: Partial<{ id: number; text: string }> = {}): { id: number; text: string } => ({
  id: Math.floor(Math.random() * 1000),
  text: 'Test note',
  ...overrides,
});

export const CreateMockNotes = (count: number): { id: number; text: string }[] => 
  Array.from({ length: count }, (_, index) => 
    CreateMockNote({ id: index + 1, text: `Test note ${index + 1}` })
  );

// Mock fetch responses for API testing
export const MockFetchSuccess = <T,>(data: T) => {
  global.fetch = jest.fn().mockResolvedValue({
    ok: true,
    json: async (): Promise<T> => data,
  });
};

export const MockFetchError = (error: Error) => {
  global.fetch = jest.fn().mockRejectedValue(error);
};

export const MockFetchHttpError = (status: number) => {
  global.fetch = jest.fn().mockResolvedValue({
    ok: false,
    status,
  });
};

// Data validation utilities
export type NoteLike = { id: number; text: string };

export const ValidateNoteStructure = (note: unknown): note is NoteLike => {
  return (
    typeof note === 'object' &&
    note !== null &&
    typeof (note as Record<string, unknown>).id === 'number' &&
    typeof (note as Record<string, unknown>).text === 'string'
  );
};

export const ValidateNoteArray = (notes: unknown): notes is NoteLike[] => {
  return Array.isArray(notes) && notes.every(ValidateNoteStructure);
};

// String processing utilities
export const SanitizeText = (text: string): string => {
  return text.trim().replace(/\s+/g, ' ');
};

export const ValidateTextInput = (text: string): { isValid: boolean; errors: string[] } => {
  const errors: string[] = [];
  
  if (typeof text !== 'string') {
    errors.push('Text must be a string');
  }
  
  if (text.trim().length === 0) {
    errors.push('Text cannot be empty');
  }
  
  if (text.length > 1000) {
    errors.push('Text is too long (max 1000 characters)');
  }
  
  return {
    isValid: errors.length === 0,
    errors
  };
};

// Array manipulation utilities
export const SortNotesById = (notes: { id: number; text: string }[]): { id: number; text: string }[] => {
  return [...notes].sort((a, b) => a.id - b.id);
};

export const SortNotesByText = (notes: { id: number; text: string }[]): { id: number; text: string }[] => {
  return [...notes].sort((a, b) => a.text.localeCompare(b.text));
};

export const FilterNotesByText = (notes: { id: number; text: string }[], searchTerm: string): { id: number; text: string }[] => {
  return notes.filter(note => 
    note.text.toLowerCase().includes(searchTerm.toLowerCase())
  );
};

// Error handling utilities
export interface ApiError extends Error { status: number }

export const CreateApiError = (message: string, status: number = 500): ApiError => {
  const error = new Error(message) as ApiError;
  error.status = status;
  return error;
};

export const IsApiError = (error: unknown): error is ApiError => {
  return error instanceof Error && 'status' in (error as unknown as Record<string, unknown>);
};

// Performance testing utilities
export const MeasureExecutionTime = async <T,>(fn: () => Promise<T>): Promise<{ result: T; executionTime: number }> => {
  const start = performance.now();
  const result = await fn();
  const end = performance.now();
  
  return {
    result,
    executionTime: end - start
  };
};

// Type checking utilities
export const IsString = (value: unknown): value is string => typeof value === 'string';
export const IsNumber = (value: unknown): value is number => typeof value === 'number';
export const IsArray = (value: unknown): value is unknown[] => Array.isArray(value);
export const IsObject = (value: unknown): value is Record<string, unknown> => typeof value === 'object' && value !== null;
