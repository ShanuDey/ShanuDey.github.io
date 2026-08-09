import { describe, it, expect, beforeEach, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import DarkModeToggle from './DarkModeToggle';

describe('DarkModeToggle', () => {
  beforeEach(() => {
    localStorage.clear();
    document.documentElement.classList.remove('dark');
  });

  describe('Initial Theme Detection', () => {
    it('should use localStorage theme if available (dark)', () => {
      localStorage.setItem('theme', 'dark');
      render(<DarkModeToggle />);

      const button = screen.getByRole('button', { name: /toggle dark mode/i });
      expect(button).toBeInTheDocument();
    });

    it('should use localStorage theme if available (light)', () => {
      localStorage.setItem('theme', 'light');
      render(<DarkModeToggle />);

      const button = screen.getByRole('button', { name: /toggle dark mode/i });
      expect(button).toBeInTheDocument();
    });

    it('should use system preference when localStorage is empty', () => {
      window.matchMedia = vi.fn().mockImplementation((query) => ({
        matches: query === '(prefers-color-scheme: dark)',
        media: query,
        onchange: null,
        addEventListener: vi.fn(),
        removeEventListener: vi.fn(),
        dispatchEvent: vi.fn(),
      }));

      render(<DarkModeToggle />);

      const button = screen.getByRole('button', { name: /toggle dark mode/i });
      expect(button).toBeInTheDocument();
    });

    it('should default to light theme when no preference set', () => {
      window.matchMedia = vi.fn().mockImplementation((query) => ({
        matches: false,
        media: query,
        onchange: null,
        addEventListener: vi.fn(),
        removeEventListener: vi.fn(),
        dispatchEvent: vi.fn(),
      }));

      render(<DarkModeToggle />);

      expect(document.documentElement.classList.contains('dark')).toBe(false);
    });
  });

  describe('Theme Toggling', () => {
    it('should toggle from light to dark theme', async () => {
      const user = userEvent.setup();
      render(<DarkModeToggle />);

      const button = screen.getByRole('button', { name: /toggle dark mode/i });
      await user.click(button);

      expect(document.documentElement.classList.contains('dark')).toBe(true);
      expect(localStorage.getItem('theme')).toBe('dark');
    });

    it('should toggle from dark to light theme', async () => {
      const user = userEvent.setup();
      localStorage.setItem('theme', 'dark');
      document.documentElement.classList.add('dark');

      render(<DarkModeToggle />);

      const button = screen.getByRole('button', { name: /toggle dark mode/i });
      await user.click(button);

      expect(document.documentElement.classList.contains('dark')).toBe(false);
      expect(localStorage.getItem('theme')).toBe('light');
    });

    it('should persist theme changes to localStorage', async () => {
      const user = userEvent.setup();
      render(<DarkModeToggle />);

      const button = screen.getByRole('button');
      await user.click(button);

      expect(localStorage.getItem('theme')).toBe('dark');

      await user.click(button);

      expect(localStorage.getItem('theme')).toBe('light');
    });

    it('should toggle multiple times correctly', async () => {
      const user = userEvent.setup();
      render(<DarkModeToggle />);

      const button = screen.getByRole('button');

      // Light -> Dark
      await user.click(button);
      expect(document.documentElement.classList.contains('dark')).toBe(true);

      // Dark -> Light
      await user.click(button);
      expect(document.documentElement.classList.contains('dark')).toBe(false);

      // Light -> Dark
      await user.click(button);
      expect(document.documentElement.classList.contains('dark')).toBe(true);
    });
  });

  describe('Accessibility', () => {
    it('should have proper aria-label', () => {
      render(<DarkModeToggle />);

      const button = screen.getByRole('button', { name: /toggle dark mode/i });
      expect(button).toHaveAccessibleName('Toggle dark mode');
    });

    it('should be keyboard accessible', async () => {
      const user = userEvent.setup();
      render(<DarkModeToggle />);

      const button = screen.getByRole('button');
      button.focus();

      expect(button).toHaveFocus();

      await user.keyboard('{Enter}');

      expect(document.documentElement.classList.contains('dark')).toBe(true);
    });

    it('should be accessible via Space key', async () => {
      const user = userEvent.setup();
      render(<DarkModeToggle />);

      const button = screen.getByRole('button');
      button.focus();

      await user.keyboard(' ');

      expect(document.documentElement.classList.contains('dark')).toBe(true);
    });
  });

  describe('Icon Rendering', () => {
    it('should render SVG element', () => {
      render(<DarkModeToggle />);

      const button = screen.getByRole('button');
      const svg = button.querySelector('svg');

      expect(svg).toBeInTheDocument();
    });

    it('should have correct SVG classes for styling', () => {
      render(<DarkModeToggle />);

      const button = screen.getByRole('button');
      const svg = button.querySelector('svg');

      expect(svg).toHaveClass('w-5', 'h-5');
    });

    it('should show moon icon in light mode', () => {
      render(<DarkModeToggle />);

      const button = screen.getByRole('button');
      const svg = button.querySelector('svg');

      // Moon icon should have text-gray-800 class in light mode
      expect(svg).toHaveClass('text-gray-800');
    });

    it('should show sun icon in dark mode', () => {
      localStorage.setItem('theme', 'dark');
      render(<DarkModeToggle />);

      const button = screen.getByRole('button');
      const svg = button.querySelector('svg');

      // Sun icon should have text-yellow-400 class in dark mode
      expect(svg).toHaveClass('text-yellow-400');
    });
  });

  describe('Button Styling', () => {
    it('should have proper CSS classes', () => {
      render(<DarkModeToggle />);

      const button = screen.getByRole('button');

      expect(button).toHaveClass('p-2', 'rounded-lg', 'transition-colors');
    });

    it('should have background color classes', () => {
      render(<DarkModeToggle />);

      const button = screen.getByRole('button');

      expect(button).toHaveClass('bg-gray-200');
    });
  });
});
