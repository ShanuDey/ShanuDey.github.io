import { describe, it, expect } from 'vitest';

type Project = {
  data: {
    title: string;
    dateCompleted: Date;
    featured: boolean;
    category: 'college' | 'professional';
  };
};

describe('Projects Page Filtering and Sorting', () => {
  const mockProjects: Project[] = [
    {
      data: {
        title: 'Featured Pro',
        dateCompleted: new Date('2024-03-01'),
        featured: true,
        category: 'professional',
      },
    },
    {
      data: {
        title: 'Old College',
        dateCompleted: new Date('2022-01-01'),
        featured: false,
        category: 'college',
      },
    },
    {
      data: {
        title: 'Recent Pro',
        dateCompleted: new Date('2024-06-01'),
        featured: false,
        category: 'professional',
      },
    },
    {
      data: {
        title: 'Featured College',
        dateCompleted: new Date('2023-05-01'),
        featured: true,
        category: 'college',
      },
    },
  ];

  describe('Date Sorting', () => {
    it('should sort projects by dateCompleted descending (newest first)', () => {
      const sorted = [...mockProjects].sort(
        (a, b) =>
          b.data.dateCompleted.getTime() - a.data.dateCompleted.getTime()
      );

      expect(sorted[0].data.title).toBe('Recent Pro');
      expect(sorted[1].data.title).toBe('Featured Pro');
      expect(sorted[2].data.title).toBe('Featured College');
      expect(sorted[3].data.title).toBe('Old College');
    });

    it('should maintain sort order with getTime()', () => {
      const sorted = [...mockProjects].sort(
        (a, b) =>
          b.data.dateCompleted.getTime() - a.data.dateCompleted.getTime()
      );

      for (let i = 0; i < sorted.length - 1; i++) {
        expect(
          sorted[i].data.dateCompleted.getTime()
        ).toBeGreaterThanOrEqual(sorted[i + 1].data.dateCompleted.getTime());
      }
    });
  });

  describe('Filtering', () => {
    it('should filter featured projects', () => {
      const featured = mockProjects.filter((p) => p.data.featured);

      expect(featured).toHaveLength(2);
      expect(featured.map((p) => p.data.title)).toContain('Featured Pro');
      expect(featured.map((p) => p.data.title)).toContain('Featured College');
    });

    it('should filter professional non-featured projects', () => {
      const professionalNonFeatured = mockProjects.filter(
        (p) => p.data.category === 'professional' && !p.data.featured
      );

      expect(professionalNonFeatured).toHaveLength(1);
      expect(professionalNonFeatured[0].data.title).toBe('Recent Pro');
    });

    it('should filter college projects', () => {
      const college = mockProjects.filter((p) => p.data.category === 'college');

      expect(college).toHaveLength(2);
      expect(college.map((p) => p.data.title)).toContain('Old College');
      expect(college.map((p) => p.data.title)).toContain('Featured College');
    });

    it('should filter professional projects', () => {
      const professional = mockProjects.filter(
        (p) => p.data.category === 'professional'
      );

      expect(professional).toHaveLength(2);
    });

    it('should handle empty results gracefully', () => {
      const nonExistent = mockProjects.filter(
        (p) => p.data.category === 'invalid' as any
      );

      expect(nonExistent).toHaveLength(0);
    });
  });

  describe('Combined Filtering and Sorting', () => {
    it('should sort featured projects by date', () => {
      const featured = mockProjects
        .filter((p) => p.data.featured)
        .sort(
          (a, b) =>
            b.data.dateCompleted.getTime() - a.data.dateCompleted.getTime()
        );

      expect(featured[0].data.title).toBe('Featured Pro'); // 2024-03
      expect(featured[1].data.title).toBe('Featured College'); // 2023-05
    });

    it('should sort professional projects by date', () => {
      const professional = mockProjects
        .filter((p) => p.data.category === 'professional')
        .sort(
          (a, b) =>
            b.data.dateCompleted.getTime() - a.data.dateCompleted.getTime()
        );

      expect(professional[0].data.title).toBe('Recent Pro');
      expect(professional[1].data.title).toBe('Featured Pro');
    });

    it('should filter and sort college projects', () => {
      const college = mockProjects
        .filter((p) => p.data.category === 'college')
        .sort(
          (a, b) =>
            b.data.dateCompleted.getTime() - a.data.dateCompleted.getTime()
        );

      expect(college[0].data.title).toBe('Featured College'); // 2023-05
      expect(college[1].data.title).toBe('Old College'); // 2022-01
    });
  });

  describe('Category Logic', () => {
    it('should correctly identify featured projects', () => {
      const featuredCount = mockProjects.filter(
        (p) => p.data.featured
      ).length;
      expect(featuredCount).toBe(2);
    });

    it('should correctly identify non-featured projects', () => {
      const nonFeaturedCount = mockProjects.filter(
        (p) => !p.data.featured
      ).length;
      expect(nonFeaturedCount).toBe(2);
    });

    it('should have mutually exclusive featured/non-featured groups', () => {
      const featured = mockProjects.filter((p) => p.data.featured);
      const nonFeatured = mockProjects.filter((p) => !p.data.featured);

      expect(featured.length + nonFeatured.length).toBe(mockProjects.length);
    });
  });

  describe('Edge Cases', () => {
    it('should handle empty project array', () => {
      const empty: Project[] = [];
      const sorted = [...empty].sort(
        (a, b) =>
          b.data.dateCompleted.getTime() - a.data.dateCompleted.getTime()
      );

      expect(sorted).toHaveLength(0);
    });

    it('should handle single project', () => {
      const single = [mockProjects[0]];
      const sorted = [...single].sort(
        (a, b) =>
          b.data.dateCompleted.getTime() - a.data.dateCompleted.getTime()
      );

      expect(sorted).toHaveLength(1);
      expect(sorted[0]).toBe(single[0]);
    });

    it('should handle projects with same date', () => {
      const sameDate = new Date('2024-01-01');
      const projects: Project[] = [
        {
          data: {
            title: 'Project A',
            dateCompleted: sameDate,
            featured: false,
            category: 'professional',
          },
        },
        {
          data: {
            title: 'Project B',
            dateCompleted: sameDate,
            featured: false,
            category: 'professional',
          },
        },
      ];

      const sorted = [...projects].sort(
        (a, b) =>
          b.data.dateCompleted.getTime() - a.data.dateCompleted.getTime()
      );

      expect(sorted).toHaveLength(2);
      expect(sorted[0].data.dateCompleted.getTime()).toBe(
        sorted[1].data.dateCompleted.getTime()
      );
    });
  });
});
