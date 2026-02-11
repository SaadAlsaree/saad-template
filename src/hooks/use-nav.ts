'use client';

/**
 * Hook to get navigation items
 *
 * @param items - Array of navigation items
 * @returns The same items (no filtering)
 */
import type { NavItem } from '@/types';

export function useFilteredNavItems(items: NavItem[]) {
  // Simply return items without filtering (no RBAC)
  return items;
}
