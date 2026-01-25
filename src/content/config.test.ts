import { describe, it, expect } from 'vitest';
import { z } from 'zod';

// Recreate schemas for testing (matching config.ts)
const projectSchema = z.object({
  title: z.string(),
  description: z.string(),
  image: z.string().optional(),
  technologies: z.array(z.string()),
  category: z.enum(['college', 'professional']),
  featured: z.boolean().default(false),
  dateCompleted: z.date(),
  sourceCode: z.string().optional(),
  nda: z.boolean().default(false),
  order: z.number().optional(),
});

const experienceSchema = z.object({
  company: z.string(),
  role: z.string(),
  type: z.enum(['work', 'education']),
  startDate: z.date(),
  endDate: z.date().optional(),
  current: z.boolean().default(false),
  location: z.string(),
  description: z.string(),
  technologies: z.array(z.string()),
  achievements: z.array(z.string()),
  order: z.number(),
});

const certificationSchema = z.object({
  title: z.string(),
  issuer: z.string(),
  issueDate: z.date(),
  badge: z.string().optional(),
  badgeId: z.string().optional(),
  credentialId: z.string().optional(),
  credentialUrl: z.string().optional(),
  skills: z.array(z.string()),
  order: z.number(),
});

describe('Content Collection Schemas', () => {
  describe('Project Schema Validation', () => {
    it('should validate valid project data', () => {
      const validProject = {
        title: 'Test Project',
        description: 'A test project',
        technologies: ['React', 'TypeScript'],
        category: 'professional' as const,
        dateCompleted: new Date('2024-01-01'),
        featured: true,
        nda: false,
      };

      const result = projectSchema.safeParse(validProject);
      expect(result.success).toBe(true);
    });

    it('should reject project with invalid category', () => {
      const invalidProject = {
        title: 'Test',
        description: 'Test',
        technologies: ['React'],
        category: 'invalid',
        dateCompleted: new Date(),
      };

      const result = projectSchema.safeParse(invalidProject);
      expect(result.success).toBe(false);
    });

    it('should apply default values for optional boolean fields', () => {
      const minimalProject = {
        title: 'Minimal',
        description: 'Minimal project',
        technologies: ['React'],
        category: 'college' as const,
        dateCompleted: new Date(),
      };

      const result = projectSchema.parse(minimalProject);
      expect(result.featured).toBe(false);
      expect(result.nda).toBe(false);
    });

    it('should allow optional fields to be undefined', () => {
      const project = {
        title: 'Test',
        description: 'Test',
        technologies: ['React'],
        category: 'professional' as const,
        dateCompleted: new Date(),
      };

      const result = projectSchema.parse(project);
      expect(result.image).toBeUndefined();
      expect(result.sourceCode).toBeUndefined();
      expect(result.order).toBeUndefined();
    });

    it('should require technologies array', () => {
      const project = {
        title: 'Test',
        description: 'Test',
        category: 'college' as const,
        dateCompleted: new Date(),
      };

      const result = projectSchema.safeParse(project);
      expect(result.success).toBe(false);
    });

    it('should validate both category enum values', () => {
      const collegeProject = {
        title: 'Test',
        description: 'Test',
        technologies: ['React'],
        category: 'college' as const,
        dateCompleted: new Date(),
      };

      const professionalProject = {
        title: 'Test',
        description: 'Test',
        technologies: ['React'],
        category: 'professional' as const,
        dateCompleted: new Date(),
      };

      expect(projectSchema.safeParse(collegeProject).success).toBe(true);
      expect(projectSchema.safeParse(professionalProject).success).toBe(true);
    });

    it('should require dateCompleted as Date object', () => {
      const projectWithStringDate = {
        title: 'Test',
        description: 'Test',
        technologies: ['React'],
        category: 'college' as const,
        dateCompleted: '2024-01-01',
      };

      const result = projectSchema.safeParse(projectWithStringDate);
      expect(result.success).toBe(false);
    });
  });

  describe('Experience Schema Validation', () => {
    it('should validate valid work experience', () => {
      const validExperience = {
        company: 'Tech Corp',
        role: 'Developer',
        type: 'work' as const,
        startDate: new Date('2023-01-01'),
        endDate: new Date('2024-01-01'),
        location: 'Remote',
        description: 'Work description',
        technologies: ['Python', 'AWS'],
        achievements: ['Achievement 1'],
        order: 1,
      };

      const result = experienceSchema.safeParse(validExperience);
      expect(result.success).toBe(true);
    });

    it('should allow current position without endDate', () => {
      const currentJob = {
        company: 'Current Corp',
        role: 'Senior Dev',
        type: 'work' as const,
        startDate: new Date('2023-01-01'),
        current: true,
        location: 'Remote',
        description: 'Current work',
        technologies: ['TypeScript'],
        achievements: ['Leading team'],
        order: 1,
      };

      const result = experienceSchema.parse(currentJob);
      expect(result.current).toBe(true);
      expect(result.endDate).toBeUndefined();
    });

    it('should validate education type', () => {
      const education = {
        company: 'University',
        role: 'Student',
        type: 'education' as const,
        startDate: new Date('2018-01-01'),
        endDate: new Date('2022-01-01'),
        location: 'Campus',
        description: 'Degree',
        technologies: [],
        achievements: [],
        order: 2,
      };

      const result = experienceSchema.safeParse(education);
      expect(result.success).toBe(true);
    });

    it('should require order field', () => {
      const experienceWithoutOrder = {
        company: 'Company',
        role: 'Role',
        type: 'work' as const,
        startDate: new Date(),
        location: 'Location',
        description: 'Description',
        technologies: [],
        achievements: [],
      };

      const result = experienceSchema.safeParse(experienceWithoutOrder);
      expect(result.success).toBe(false);
    });

    it('should default current to false', () => {
      const experience = {
        company: 'Company',
        role: 'Role',
        type: 'work' as const,
        startDate: new Date(),
        endDate: new Date(),
        location: 'Location',
        description: 'Description',
        technologies: [],
        achievements: [],
        order: 1,
      };

      const result = experienceSchema.parse(experience);
      expect(result.current).toBe(false);
    });
  });

  describe('Certification Schema Validation', () => {
    it('should validate complete certification data', () => {
      const cert = {
        title: 'AWS Certified',
        issuer: 'Amazon Web Services',
        issueDate: new Date('2024-01-01'),
        badge: '/badges/aws.png',
        credentialId: 'ABC123',
        credentialUrl: 'https://aws.amazon.com/verify',
        skills: ['AWS', 'Cloud'],
        order: 1,
      };

      const result = certificationSchema.safeParse(cert);
      expect(result.success).toBe(true);
    });

    it('should allow minimal certification without optional fields', () => {
      const cert = {
        title: 'Certificate',
        issuer: 'Issuing Body',
        issueDate: new Date('2024-01-01'),
        skills: ['Skill1'],
        order: 1,
      };

      const result = certificationSchema.parse(cert);
      expect(result.badge).toBeUndefined();
      expect(result.badgeId).toBeUndefined();
      expect(result.credentialId).toBeUndefined();
      expect(result.credentialUrl).toBeUndefined();
    });

    it('should require order field', () => {
      const certWithoutOrder = {
        title: 'Certificate',
        issuer: 'Issuer',
        issueDate: new Date(),
        skills: ['Skill'],
      };

      const result = certificationSchema.safeParse(certWithoutOrder);
      expect(result.success).toBe(false);
    });

    it('should require skills array', () => {
      const certWithoutSkills = {
        title: 'Certificate',
        issuer: 'Issuer',
        issueDate: new Date(),
        order: 1,
      };

      const result = certificationSchema.safeParse(certWithoutSkills);
      expect(result.success).toBe(false);
    });

    it('should validate with empty skills array', () => {
      const cert = {
        title: 'Certificate',
        issuer: 'Issuer',
        issueDate: new Date(),
        skills: [],
        order: 1,
      };

      const result = certificationSchema.safeParse(cert);
      expect(result.success).toBe(true);
    });
  });
});
