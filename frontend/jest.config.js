module.exports = {
  // Test environment
  testEnvironment: 'jsdom',
  
  // Setup files
  setupFilesAfterEnv: ['<rootDir>/src/setupTests.ts'],
  
  // Module name mapping for CSS imports
  moduleNameMapping: {
    '\\.(css|less|scss|sass)$': 'identity-obj-proxy',
  },
  
  // Test file patterns
  testMatch: [
    '<rootDir>/src/**/__tests__/**/*.{js,jsx,ts,tsx}',
    '<rootDir>/src/**/*.{test,spec}.{js,jsx,ts,tsx}',
  ],
  
  // Coverage configuration
  collectCoverageFrom: [
    'src/**/*.{js,jsx,ts,tsx}',
    '!src/**/*.d.ts',
    '!src/index.tsx',
    '!src/setupProxy.js',
  ],
  
  // Coverage thresholds
  // for sprint 2 and onwards at a min we want to have atleast 30% coverage over statements for the whole frontend as we will have majority of critical behavior over this
  coverageThreshold: {
    global: {
      // "statements" in Jest coverage refers to the percentage of executable statements (code lines) that have been run by tests.
      statements: 30,
      lines: 0,
      functions: 0,
      branches: 0,
    },
  },
  
  // Transform ignore patterns
  transformIgnorePatterns: [
    'node_modules/(?!(.*\\.mjs$))',
  ],
};
