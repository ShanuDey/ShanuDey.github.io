import { describe, it, expect } from 'vitest';
import { skills, type SkillCategory } from './skills';

describe('Skills Data Structure', () => {
  it('should export an array of skill categories', () => {
    expect(Array.isArray(skills)).toBe(true);
    expect(skills.length).toBeGreaterThan(0);
  });

  it('should have valid structure for each category', () => {
    skills.forEach((category: SkillCategory) => {
      expect(category).toHaveProperty('name');
      expect(category).toHaveProperty('color');
      expect(category).toHaveProperty('skills');

      expect(typeof category.name).toBe('string');
      expect(typeof category.color).toBe('string');
      expect(Array.isArray(category.skills)).toBe(true);
    });
  });

  it('should have non-empty skills arrays', () => {
    skills.forEach((category) => {
      expect(category.skills.length).toBeGreaterThan(0);
      expect(category.name.length).toBeGreaterThan(0);
      expect(category.color.length).toBeGreaterThan(0);
    });
  });

  it('should have unique category names', () => {
    const names = skills.map((c) => c.name);
    const uniqueNames = new Set(names);
    expect(uniqueNames.size).toBe(names.length);
  });

  it('should include expected categories', () => {
    const categoryNames = skills.map((c) => c.name);

    expect(categoryNames).toContain('Backend');
    expect(categoryNames).toContain('Cloud & DevOps');
    expect(categoryNames).toContain('Frontend');
    expect(categoryNames).toContain('Databases');
    expect(categoryNames).toContain('Testing & QA');
    expect(categoryNames).toContain('Other Technologies');
  });

  it('should have valid color names', () => {
    const validColors = [
      'blue',
      'purple',
      'green',
      'orange',
      'pink',
      'indigo',
      'red',
      'yellow',
    ];

    skills.forEach((category) => {
      expect(validColors).toContain(category.color);
    });
  });

  it('should have all skills as non-empty strings', () => {
    skills.forEach((category) => {
      category.skills.forEach((skill) => {
        expect(typeof skill).toBe('string');
        expect(skill.length).toBeGreaterThan(0);
      });
    });
  });

  it('should have at least 4 skills per category', () => {
    skills.forEach((category) => {
      expect(category.skills.length).toBeGreaterThanOrEqual(4);
    });
  });
});
