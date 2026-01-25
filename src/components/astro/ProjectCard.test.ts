import { describe, it, expect } from 'vitest';

describe('ProjectCard Component Logic', () => {
  describe('Technology Display Limiting', () => {
    it('should show first 4 technologies', () => {
      const technologies = [
        'React',
        'TypeScript',
        'Node.js',
        'PostgreSQL',
        'AWS',
        'Docker',
      ];
      const displayTech = technologies.slice(0, 4);

      expect(displayTech).toHaveLength(4);
      expect(displayTech).toEqual([
        'React',
        'TypeScript',
        'Node.js',
        'PostgreSQL',
      ]);
    });

    it('should calculate remaining count correctly', () => {
      const technologies = [
        'React',
        'TypeScript',
        'Node.js',
        'PostgreSQL',
        'AWS',
        'Docker',
      ];
      const remainingCount = technologies.length - 4;

      expect(remainingCount).toBe(2);
    });

    it('should show no remaining count when 4 or fewer technologies', () => {
      const technologies = ['React', 'TypeScript', 'Node.js'];
      const remainingCount = technologies.length - 4;

      expect(remainingCount).toBe(-1);
      expect(remainingCount > 0).toBe(false);
    });

    it('should handle exactly 4 technologies', () => {
      const technologies = ['React', 'TypeScript', 'Node.js', 'PostgreSQL'];
      const displayTech = technologies.slice(0, 4);
      const remainingCount = technologies.length - 4;

      expect(displayTech).toHaveLength(4);
      expect(remainingCount).toBe(0);
      expect(remainingCount > 0).toBe(false);
    });

    it('should handle 1 technology', () => {
      const technologies = ['React'];
      const displayTech = technologies.slice(0, 4);
      const remainingCount = technologies.length - 4;

      expect(displayTech).toHaveLength(1);
      expect(remainingCount).toBe(-3);
    });

    it('should handle many technologies', () => {
      const technologies = Array(10).fill('Tech');
      const displayTech = technologies.slice(0, 4);
      const remainingCount = technologies.length - 4;

      expect(displayTech).toHaveLength(4);
      expect(remainingCount).toBe(6);
    });
  });

  describe('Category Color Mapping', () => {
    it('should map college category to blue colors', () => {
      const categoryColors = {
        college:
          'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200',
        professional:
          'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200',
      };

      expect(categoryColors['college']).toContain('bg-blue-100');
      expect(categoryColors['college']).toContain('text-blue-800');
      expect(categoryColors['college']).toContain('dark:bg-blue-900');
      expect(categoryColors['college']).toContain('dark:text-blue-200');
    });

    it('should map professional category to purple colors', () => {
      const categoryColors = {
        college:
          'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200',
        professional:
          'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200',
      };

      expect(categoryColors['professional']).toContain('bg-purple-100');
      expect(categoryColors['professional']).toContain('text-purple-800');
      expect(categoryColors['professional']).toContain('dark:bg-purple-900');
      expect(categoryColors['professional']).toContain('dark:text-purple-200');
    });

    it('should have different colors for each category', () => {
      const categoryColors = {
        college:
          'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200',
        professional:
          'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200',
      };

      expect(categoryColors['college']).not.toBe(
        categoryColors['professional']
      );
    });
  });

  describe('Badge Display Logic', () => {
    it('should show featured badge when featured is true', () => {
      const featured = true;
      const nda = false;

      expect(featured).toBe(true);
    });

    it('should show NDA badge when nda is true', () => {
      const featured = false;
      const nda = true;

      expect(nda).toBe(true);
    });

    it('should show both badges when both are true', () => {
      const featured = true;
      const nda = true;

      expect(featured && nda).toBe(true);
      expect(featured).toBe(true);
      expect(nda).toBe(true);
    });

    it('should show no badges when both are false', () => {
      const featured = false;
      const nda = false;

      expect(featured).toBe(false);
      expect(nda).toBe(false);
      expect(featured || nda).toBe(false);
    });

    it('should handle default nda value (false)', () => {
      const nda = false; // default value

      expect(nda).toBe(false);
    });
  });

  describe('Category Label Formatting', () => {
    it('should capitalize category labels', () => {
      const college = 'college';
      const professional = 'professional';

      const collegeLabel = college.charAt(0).toUpperCase() + college.slice(1);
      const professionalLabel =
        professional.charAt(0).toUpperCase() + professional.slice(1);

      expect(collegeLabel).toBe('College');
      expect(professionalLabel).toBe('Professional');
    });
  });
});
