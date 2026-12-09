'use client';

import { AppShell, Avatar, Burger, Group, Text } from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';

import { useSession } from '@/lib/auth-client';
import { Sidebar } from './Sidebar';

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [opened, { toggle, close }] = useDisclosure();
  const { data: session } = useSession();

  return (
    <AppShell
      header={{ height: 60 }}
      navbar={{
        width: 240,
        breakpoint: 'sm',
        collapsed: { mobile: !opened },
      }}
      padding="md"
      bg="dark.8"
    >
      {/* Шапка сверху (постоянная) */}
      <AppShell.Header bg="dark.8" style={{ borderColor: '#252A34' }}>
        <Group h="100%" px="md" justify="space-between">
          <Group gap="sm">
            <Burger opened={opened} onClick={toggle} hiddenFrom="sm" size="sm" />
            <Text fw={800} size="lg" c="white">
              PitStop
            </Text>
          </Group>

          <Avatar size="sm" radius="xl" color="pitstopOrange">
            {session?.user?.name?.[0]?.toUpperCase() ?? 'U'}
          </Avatar>
        </Group>
      </AppShell.Header>

      {/* Меню слева (постоянное) */}
      <AppShell.Navbar p="sm" bg="dark.8" style={{ borderColor: '#252A34' }}>
        <Sidebar onLinkClick={close} />
      </AppShell.Navbar>

      {/* Правая часть (сюда Next.js сам подставляет profile/page.tsx или garage/page.tsx) */}
      <AppShell.Main>{children}</AppShell.Main>
    </AppShell>
  );
}