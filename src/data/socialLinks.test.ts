import { describe, it, expect } from 'vitest';
import { socialLinks } from './socialLinks';

describe('Social Links Data', () => {
  it('should have all required social links', () => {
    expect(socialLinks).toHaveProperty('linkedin');
    expect(socialLinks).toHaveProperty('github');
    expect(socialLinks).toHaveProperty('email');
  });

  it('should have valid URLs for linkedin and github', () => {
    expect(socialLinks.linkedin).toMatch(/^https:\/\//);
    expect(socialLinks.github).toMatch(/^https:\/\//);
  });

  it('should have valid LinkedIn URL format', () => {
    expect(socialLinks.linkedin).toMatch(/linkedin\.com\/in\//);
  });

  it('should have valid GitHub URL format', () => {
    expect(socialLinks.github).toMatch(/github\.com\//);
  });

  it('should have valid email format', () => {
    expect(socialLinks.email).toMatch(/^[^\s@]+@[^\s@]+\.[^\s@]+$/);
  });

  it('should have non-empty values', () => {
    expect(socialLinks.linkedin.length).toBeGreaterThan(0);
    expect(socialLinks.github.length).toBeGreaterThan(0);
    expect(socialLinks.email.length).toBeGreaterThan(0);
  });

  it('should have valid domain in email', () => {
    expect(socialLinks.email).toContain('@');
    const domain = socialLinks.email.split('@')[1];
    expect(domain).toContain('.');
  });
});
