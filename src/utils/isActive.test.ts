import { describe, it, expect } from 'vitest';
import { isActive } from './isActive';

describe('isActive - Navigation Active State Detection', () => {
  describe('Home Page (/) logic', () => {
    it('should return true only for exact match on home page', () => {
      expect(isActive('/', '/')).toBe(true);
    });

    it('should return false for non-home pages when checking home', () => {
      expect(isActive('/about', '/')).toBe(false);
      expect(isActive('/projects', '/')).toBe(false);
      expect(isActive('/projects/my-project', '/')).toBe(false);
    });
  });

  describe('Non-home page navigation', () => {
    it('should return true for exact path match', () => {
      expect(isActive('/about', '/about')).toBe(true);
      expect(isActive('/projects', '/projects')).toBe(true);
      expect(isActive('/skills', '/skills')).toBe(true);
      expect(isActive('/experience', '/experience')).toBe(true);
    });

    it('should return true for nested paths (startsWith)', () => {
      expect(isActive('/projects/my-project', '/projects')).toBe(true);
      expect(isActive('/projects/another-project', '/projects')).toBe(true);
    });

    it('should return false for different paths', () => {
      expect(isActive('/about', '/projects')).toBe(false);
      expect(isActive('/skills', '/experience')).toBe(false);
      expect(isActive('/certifications', '/projects')).toBe(false);
    });

    it('should handle trailing slashes correctly', () => {
      expect(isActive('/about/', '/about')).toBe(true);
      expect(isActive('/about', '/about/')).toBe(false); // startsWith('/about/') on '/about'
    });
  });

  describe('Edge cases', () => {
    it('should handle similar path prefixes', () => {
      // '/project' should not match '/projects'
      expect(isActive('/project', '/projects')).toBe(false);
    });

    it('should be case-sensitive', () => {
      expect(isActive('/About', '/about')).toBe(false);
      expect(isActive('/about', '/About')).toBe(false);
    });

    it('should handle empty strings', () => {
      expect(isActive('', '')).toBe(true);
      expect(isActive('/', '')).toBe(true); // startsWith('')
      expect(isActive('', '/')).toBe(false);
    });
  });
});
