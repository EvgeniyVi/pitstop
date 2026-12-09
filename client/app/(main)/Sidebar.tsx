'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { NavLink, Stack } from '@mantine/core';
import { NAV_ITEMS } from '@/lib/navigation';

export function Sidebar({ onLinkClick }: { onLinkClick?: () => void }) {
  const pathname = usePathname();

  return (
    <Stack gap={4}>
      {NAV_ITEMS.map((item) => (
        <NavLink
          key={item.href}
          styles={{
            root: {
              borderRadius: 8,
              color: pathname === item.href ? '#FFFFFF' : '#9CA3AF',
              backgroundColor: pathname === item.href ? 'rgba(255, 90, 31, 0.16)' : 'transparent',
              borderLeft: pathname === item.href ? '3px solid #FF5A1F' : '3px solid transparent',
            },
          }}
          component={Link}
          href={item.href}
          label={item.label}
          active={pathname === item.href}
          color="pitstopOrange"
          variant="light"
          onClick={onLinkClick}
        />
      ))}
    </Stack>
  );
}
