# Testing Guide

This document provides guidance for running and writing tests in the portfolio project.

## Overview

The project uses **Vitest** as the test framework with **React Testing Library** for React component testing and **Happy DOM** for server-rendered Astro component testing.

## Running Tests

```bash
# Run tests in watch mode (default)
npm test

# Run tests once (CI mode)
npm run test:run

# Run tests with UI
npm run test:ui

# Run tests with coverage report
npm run test:coverage

# Run tests in watch mode (explicit)
npm run test:watch
```

## Test Structure

Tests are co-located with their source files:

```
src/
├── components/
│   ├── react/
│   │   ├── DarkModeToggle.tsx
│   │   └── DarkModeToggle.test.tsx
│   └── astro/
│       ├── Header.astro
│       └── Header.test.ts
├── data/
│   ├── skills.ts
│   └── skills.test.ts
└── utils/
    ├── isActive.ts
    └── isActive.test.ts
```

## What's Tested

### React Components
- **DarkModeToggle** - Theme switching, localStorage persistence, system preferences, accessibility

### Astro Component Logic
- **Header** - Navigation active state, mobile menu functionality
- **Footer** - Current year calculation
- **ProjectCard** - Technology limiting, category colors, badge logic

### Utilities
- **isActive** - Navigation path matching logic

### Data & Content
- **skills** - Data structure validation
- **socialLinks** - URL and email format validation
- **Content Collections** - Zod schema validation for projects, experience, certifications

### Page Logic
- **Projects page** - Filtering and sorting logic

## Writing Tests

### React Component Test Pattern

```typescript
import { describe, it, expect, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Component from './Component';

describe('Component', () => {
  beforeEach(() => {
    // Setup/cleanup
  });

  it('should do something', async () => {
    // Arrange
    const user = userEvent.setup();
    render(<Component />);

    // Act
    await user.click(screen.getByRole('button'));

    // Assert
    expect(screen.getByText('Result')).toBeInTheDocument();
  });
});
```

### Utility Function Test Pattern

```typescript
import { describe, it, expect } from 'vitest';
import { utilityFunction } from './utility';

describe('utilityFunction', () => {
  it('should handle case X', () => {
    expect(utilityFunction(input)).toBe(expectedOutput);
  });
});
```

### Schema Validation Test Pattern

```typescript
import { describe, it, expect } from 'vitest';
import { schema } from './schema';

describe('Schema Validation', () => {
  it('should validate correct data', () => {
    const result = schema.safeParse(validData);
    expect(result.success).toBe(true);
  });

  it('should reject invalid data', () => {
    const result = schema.safeParse(invalidData);
    expect(result.success).toBe(false);
  });
});
```

## Coverage Reports

After running `npm run test:coverage`, you can view the coverage report:

```bash
# Open coverage report in browser
open coverage/index.html
```

### Coverage Goals

- **React Components**: >90%
- **Utilities**: >95%
- **Data Structures**: 100%
- **Content Schemas**: >90%
- **Astro Component Logic**: >75%
- **Overall**: >80%

## CI/CD Integration

Tests run automatically on every push to the `master` branch via GitHub Actions:

1. Tests must pass before the build job runs
2. Build only proceeds if all tests succeed
3. Coverage reports are uploaded as artifacts
4. Failed tests block deployment

## Test Configuration

### vitest.config.ts

The Vitest configuration includes:
- **Environment**: happy-dom (fast DOM simulation)
- **Path Aliases**: Matches tsconfig.json (@components/*, @data/*, etc.)
- **Setup Files**: test/setup.ts for global mocks
- **Coverage Provider**: v8

### test/setup.ts

Global test setup includes:
- **localStorage mock**: In-memory implementation
- **matchMedia mock**: For system theme preference detection
- **Automatic cleanup**: After each test
- **jest-dom matchers**: For enhanced assertions

## Browser API Mocks

The test environment includes mocks for browser APIs:

- **localStorage**: Get, set, remove, clear
- **matchMedia**: System preference detection
- **document.documentElement**: For dark mode class manipulation

## Best Practices

1. **Test user behavior, not implementation**: Focus on what users see and do
2. **Use semantic queries**: Prefer `getByRole`, `getByLabelText` over `getByTestId`
3. **Avoid implementation details**: Don't test internal state or methods
4. **Keep tests focused**: One assertion per test when possible
5. **Use descriptive test names**: "should do X when Y" format
6. **Clean up after tests**: Use `beforeEach` and `afterEach` hooks
7. **Mock only external dependencies**: Keep tests close to real behavior

## Troubleshooting

### Tests fail with "localStorage is not defined"

This should not happen as localStorage is mocked in test/setup.ts. If you see this error, ensure test/setup.ts is being loaded correctly in vitest.config.ts.

### Tests fail with "window.matchMedia is not a function"

The matchMedia mock is in test/setup.ts. Ensure your vitest.config.ts has the correct setupFiles path.

### Path alias imports don't work

Check that vitest.config.ts has the correct path aliases matching tsconfig.json.

### Happy DOM limitations

Happy DOM is lightweight but doesn't support all browser features. For complex DOM interactions, you may need to:
- Mock the specific API
- Test the logic separately
- Consider E2E tests for full browser testing

## Examples

See the existing test files for examples:

- **React Component**: [src/components/react/DarkModeToggle.test.tsx](src/components/react/DarkModeToggle.test.tsx)
- **Utility Function**: [src/utils/isActive.test.ts](src/utils/isActive.test.ts)
- **Schema Validation**: [src/content/config.test.ts](src/content/config.test.ts)
- **Data Validation**: [src/data/skills.test.ts](src/data/skills.test.ts)
- **Page Logic**: [src/pages/projects/index.test.ts](src/pages/projects/index.test.ts)

## Additional Resources

- [Vitest Documentation](https://vitest.dev/)
- [Testing Library Documentation](https://testing-library.com/)
- [Happy DOM Documentation](https://github.com/capricorn86/happy-dom)
