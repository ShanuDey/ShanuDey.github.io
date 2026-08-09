import { describe, it, expect, beforeEach } from 'vitest';

describe('Header Mobile Menu', () => {
  beforeEach(() => {
    // Setup DOM structure matching Header.astro
    document.body.innerHTML = `
      <button id="mobile-menu-toggle">Toggle</button>
      <div id="mobile-menu" class="hidden">Menu</div>
    `;
  });

  it('should toggle mobile menu visibility on button click', () => {
    const toggle = document.getElementById('mobile-menu-toggle');
    const menu = document.getElementById('mobile-menu');

    // Simulate click handler from Header.astro
    toggle?.addEventListener('click', () => {
      menu?.classList.toggle('hidden');
    });

    expect(menu?.classList.contains('hidden')).toBe(true);

    toggle?.click();
    expect(menu?.classList.contains('hidden')).toBe(false);

    toggle?.click();
    expect(menu?.classList.contains('hidden')).toBe(true);
  });

  it('should close menu when clicking outside', () => {
    const toggle = document.getElementById('mobile-menu-toggle');
    const menu = document.getElementById('mobile-menu');

    // Open menu
    menu?.classList.remove('hidden');

    // Simulate outside click handler from Header.astro
    document.addEventListener('click', (e) => {
      if (
        !toggle?.contains(e.target as Node) &&
        !menu?.contains(e.target as Node)
      ) {
        menu?.classList.add('hidden');
      }
    });

    // Click on document body (outside)
    const clickEvent = new MouseEvent('click', { bubbles: true });
    document.body.dispatchEvent(clickEvent);

    expect(menu?.classList.contains('hidden')).toBe(true);
  });

  it('should not close menu when clicking inside menu', () => {
    const toggle = document.getElementById('mobile-menu-toggle');
    const menu = document.getElementById('mobile-menu');

    menu?.classList.remove('hidden');

    document.addEventListener('click', (e) => {
      if (
        !toggle?.contains(e.target as Node) &&
        !menu?.contains(e.target as Node)
      ) {
        menu?.classList.add('hidden');
      }
    });

    // Click inside menu
    const clickEvent = new MouseEvent('click', { bubbles: true });
    menu?.dispatchEvent(clickEvent);

    expect(menu?.classList.contains('hidden')).toBe(false);
  });

  it('should not close menu when clicking the toggle button', () => {
    const toggle = document.getElementById('mobile-menu-toggle');
    const menu = document.getElementById('mobile-menu');

    menu?.classList.remove('hidden');

    document.addEventListener('click', (e) => {
      if (
        !toggle?.contains(e.target as Node) &&
        !menu?.contains(e.target as Node)
      ) {
        menu?.classList.add('hidden');
      }
    });

    // Click on toggle button
    const clickEvent = new MouseEvent('click', { bubbles: true });
    toggle?.dispatchEvent(clickEvent);

    expect(menu?.classList.contains('hidden')).toBe(false);
  });
});
