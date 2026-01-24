import { defineCollection, z } from 'astro:content';

const projectsCollection = defineCollection({
  type: 'content',
  schema: z.object({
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
  }),
});

const experienceCollection = defineCollection({
  type: 'content',
  schema: z.object({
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
  }),
});

const certificationsCollection = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    issuer: z.string(),
    issueDate: z.date(),
    badge: z.string().optional(),
    badgeId: z.string().optional(),
    credentialId: z.string().optional(),
    credentialUrl: z.string().optional(),
    skills: z.array(z.string()),
    order: z.number(),
  }),
});

export const collections = {
  projects: projectsCollection,
  experience: experienceCollection,
  certifications: certificationsCollection,
};
