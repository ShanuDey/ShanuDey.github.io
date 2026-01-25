/**
 * Determines if a navigation item should be marked as active based on the current path.
 *
 * @param currentPath - The current page pathname
 * @param itemPath - The navigation item's path
 * @returns True if the navigation item should be active
 */
export function isActive(currentPath: string, itemPath: string): boolean {
  // Home page should only match exactly
  if (itemPath === '/') {
    return currentPath === itemPath;
  }
  // Other pages should match if the current path starts with the item path
  return currentPath.startsWith(itemPath);
}
