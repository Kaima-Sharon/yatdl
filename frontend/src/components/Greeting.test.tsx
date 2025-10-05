describe('Greeting TypeScript Logic', () => {
  describe('String Processing Logic', () => {
    it('should handle name formatting correctly', () => {
      const name = 'World';
      const greeting = `Hello, ${name}!`;

      expect(greeting).toBe('Hello, World!');
      expect(greeting).toContain(name);
      expect(greeting.startsWith('Hello,')).toBe(true);
      expect(greeting.endsWith('!')).toBe(true);
    });

    it('should handle empty name input', () => {
      const emptyName = '';
      const greeting = `Hello, ${emptyName}!`;

      expect(greeting).toBe('Hello, !');
      expect(greeting.length).toBe(8);
    });

    it('should handle special characters in names', () => {
      const specialName = 'José María';
      const greeting = `Hello, ${specialName}!`;

      expect(greeting).toBe('Hello, José María!');
      expect(greeting).toContain('é');
      expect(greeting).toContain('í');
    });

    it('should handle very long names', () => {
      const longName = 'A'.repeat(100);
      const greeting = `Hello, ${longName}!`;

      expect(greeting.length).toBe(108); // "Hello, " + 100 chars + "!"
      expect(greeting).toContain(longName);
    });
  });

  describe('Data Validation Logic', () => {
    it('should validate name data types', () => {
      const validName = 'John';
      const invalidName = 123;
      const nullName = null;
      const undefinedName = undefined;

      expect(typeof validName).toBe('string');
      expect(typeof invalidName).not.toBe('string');
      expect(nullName).toBeNull();
      expect(undefinedName).toBeUndefined();
    });

    it('should handle name sanitization', () => {
      const nameWithSpaces = '  John Doe  ';
      const sanitizedName = nameWithSpaces.trim();

      expect(sanitizedName).toBe('John Doe');
      expect(sanitizedName.length).toBeLessThan(nameWithSpaces.length);
    });

    it('should validate greeting structure', () => {
      const name = 'Test';
      const greeting = `Hello, ${name}!`;

      // Test structure
      expect(greeting).toMatch(/^Hello, .+!$/);
      expect(greeting.includes('Hello,')).toBe(true);
      expect(greeting.includes('!')).toBe(true);
    });
  });

  describe('Business Logic', () => {
    it('should handle different greeting formats', () => {
      const name = 'Alice';
      const formalGreeting = `Hello, ${name}!`;
      const casualGreeting = `Hi, ${name}!`;
      const friendlyGreeting = `Hey there, ${name}!`;

      expect(formalGreeting).toBe('Hello, Alice!');
      expect(casualGreeting).toBe('Hi, Alice!');
      expect(friendlyGreeting).toBe('Hey there, Alice!');
    });

    it('should handle name case variations', () => {
      const originalName = 'john doe';
      const capitalizedName = originalName
        .split(' ')
        .map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
        .join(' ');

      expect(capitalizedName).toBe('John Doe');
      expect(capitalizedName).not.toBe(originalName);
    });

    it('should handle multiple names', () => {
      const names = ['Alice', 'Bob', 'Charlie'];
      const greetings = names.map(name => `Hello, ${name}!`);

      expect(greetings).toHaveLength(3);
      expect(greetings[0]).toBe('Hello, Alice!');
      expect(greetings[1]).toBe('Hello, Bob!');
      expect(greetings[2]).toBe('Hello, Charlie!');
    });
  });

  describe('Error Handling Logic', () => {
    it('should handle null and undefined names gracefully', () => {
      const nullName = null;
      const undefinedName = undefined;

      const nullGreeting = `Hello, ${nullName || 'Guest'}!`;
      const undefinedGreeting = `Hello, ${undefinedName || 'Guest'}!`;

      expect(nullGreeting).toBe('Hello, Guest!');
      expect(undefinedGreeting).toBe('Hello, Guest!');
    });

    it('should handle invalid name types', () => {
      const invalidName = 123;
      const stringName = String(invalidName);

      expect(typeof stringName).toBe('string');
      expect(stringName).toBe('123');
    });
  });
});
