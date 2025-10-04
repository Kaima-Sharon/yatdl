// Test utilities focused on TypeScript logic testing

// Mock data creation utilities
export const createMockNote = (overrides: Partial<{ id: number; text: string }> = {}): { id: number; text: string } => ({
  id: Math.floor(Math.random() * 1000),
  text: 'Test note',
  ...overrides,
});

export const createMockNotes = (count: number): { id: number; text: string }[] => 
  Array.from({ length: count }, (_, index) => 
    createMockNote({ id: index + 1, text: `Test note ${index + 1}` })
  );

// Mock fetch responses for API testing
export const mockFetchSuccess = (data: any) => {
  global.fetch = jest.fn().mockResolvedValue({
    ok: true,
    json: async () => data,
  });
};

export const mockFetchError = (error: Error) => {
  global.fetch = jest.fn().mockRejectedValue(error);
};

export const mockFetchHttpError = (status: number) => {
  global.fetch = jest.fn().mockResolvedValue({
    ok: false,
    status,
  });
};

// Data validation utilities
export const validateNoteStructure = (note: any): boolean => {
  return (
    typeof note === 'object' &&
    note !== null &&
    typeof note.id === 'number' &&
    typeof note.text === 'string'
  );
};

export const validateNoteArray = (notes: any): boolean => {
  return Array.isArray(notes) && notes.every(validateNoteStructure);
};

// String processing utilities
export const sanitizeText = (text: string): string => {
  return text.trim().replace(/\s+/g, ' ');
};

export const validateTextInput = (text: string): { isValid: boolean; errors: string[] } => {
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
export const sortNotesById = (notes: { id: number; text: string }[]): { id: number; text: string }[] => {
  return [...notes].sort((a, b) => a.id - b.id);
};

export const sortNotesByText = (notes: { id: number; text: string }[]): { id: number; text: string }[] => {
  return [...notes].sort((a, b) => a.text.localeCompare(b.text));
};

export const filterNotesByText = (notes: { id: number; text: string }[], searchTerm: string): { id: number; text: string }[] => {
  return notes.filter(note => 
    note.text.toLowerCase().includes(searchTerm.toLowerCase())
  );
};

// Error handling utilities
export const createApiError = (message: string, status: number = 500): Error => {
  const error = new Error(message);
  (error as any).status = status;
  return error;
};

export const isApiError = (error: any): boolean => {
  return error instanceof Error && 'status' in error;
};

// Performance testing utilities
export const measureExecutionTime = async (fn: () => Promise<any>): Promise<{ result: any; executionTime: number }> => {
  const start = performance.now();
  const result = await fn();
  const end = performance.now();
  
  return {
    result,
    executionTime: end - start
  };
};

// Type checking utilities
export const isString = (value: any): value is string => typeof value === 'string';
export const isNumber = (value: any): value is number => typeof value === 'number';
export const isArray = (value: any): value is any[] => Array.isArray(value);
export const isObject = (value: any): value is object => typeof value === 'object' && value !== null;
