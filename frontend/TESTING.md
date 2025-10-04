# Frontend Testing Guide

This document outlines the testing setup and guidelines for the frontend React application.

## Testing Stack

- **Jest**: JavaScript testing framework
- **React Testing Library**: React component testing utilities
- **@testing-library/jest-dom**: Custom Jest matchers for DOM elements
- **@testing-library/user-event**: User interaction simulation

## Running Tests

```bash
# Run tests in watch mode (development)
npm test

# Run tests with coverage report
npm run test:coverage

# Run tests once (CI mode)
npm run test:ci
```

## Test Structure

### Test Files Location
- Component tests: `src/components/*.test.tsx`
- Service tests: `src/services/*.test.ts`
- App tests: `src/App.test.tsx`

### Test Naming Convention
- Test files: `*.test.tsx` or `*.test.ts`
- Test descriptions: Use descriptive `describe` and `it` blocks
- Example: `describe('AddNote', () => { it('should render form elements', () => { ... }) })`

## Test Utilities

Use the custom test utilities in `src/test-utils.tsx`:

## Coverage Goals

- 30% coverage

## Continuous Integration

Tests run automatically on:
- Pull request creation/updates
- Main branch pushes
- Manual workflow triggers

All tests must pass before merging to main branch.
