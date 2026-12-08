'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  Alert,
  Avatar,
  Badge,
  Box,
  Button,
  Container,
  Grid,
  Group,
  Loader,
  Modal,
  Paper,
  Stack,
  Text,
  TextInput,
  Title,
} from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';
import { useQueryClient } from '@tanstack/react-query';
import { useUserById } from '@/hooks/use-users';
import { authClient, useSession } from '@/lib/auth-client';

function getInitials(name?: string) {
  if (!name) return '—';
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join('');
}

function formatDate(dateString?: string) {
  if (!dateString) return '—';
  return new Date(dateString).toLocaleDateString('ru-RU', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
  });
}

export default function ProfilePage() {
  const router = useRouter();
  const queryClient = useQueryClient();

  const { data: session, isPending: isSessionPending } = useSession();
  const userId = session?.user?.id;
  const { data: user, isPending, isError, error } = useUserById(userId);

  const [opened, { open, close }] = useDisclosure(false);
  const [nameInput, setNameInput] = useState('');
  const [isSaving, setIsSaving] = useState(false);
  const [isSigningOut, setIsSigningOut] = useState(false);
  const [actionError, setActionError] = useState<string | null>(null);

  const displayName = user?.name ?? session?.user?.name ?? 'Без имени';
  const displayEmail = user?.email ?? session?.user?.email ?? '—';
  const displayId = user?.id ?? userId ?? '—';
  const createdAt = formatDate(user?.createdAt);
  const updatedAt = formatDate(user?.updatedAt);
  const initials = getInitials(displayName);

  useEffect(() => {
    setNameInput(user?.name ?? session?.user?.name ?? '');
  }, [user?.name, session?.user?.name]);

  const handleOpenEdit = () => {
    setActionError(null);
    setNameInput(displayName === 'Без имени' ? '' : displayName);
    open();
  };

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = nameInput.trim();

    if (!trimmedName) {
      setActionError('Введите имя');
      return;
    }

    setIsSaving(true);
    setActionError(null);

    try {
      const { error: updateError } = await authClient.updateUser({
        name: trimmedName,
      });

      if (updateError) {
        setActionError(updateError.message || 'Не удалось обновить профиль');
        return;
      }

      if (userId) {
        await queryClient.invalidateQueries({ queryKey: ['user', userId] });
      }

      close();
    } catch (err) {
      setActionError(err instanceof Error ? err.message : 'Ошибка при сохранении');
    } finally {
      setIsSaving(false);
    }
  };

  const handleSignOut = async () => {
    setIsSigningOut(true);
    setActionError(null);

    try {
      await authClient.signOut({
        fetchOptions: {
          onSuccess: () => {
            queryClient.clear();
            router.push('/login');
            router.refresh();
          },
        },
      });
    } catch (err) {
      setActionError(err instanceof Error ? err.message : 'Не удалось выйти из аккаунта');
      setIsSigningOut(false);
    }
  };

  if (isSessionPending || (Boolean(userId) && isPending)) {
    return (
      <Container size="md" py="xl">
        <Group gap="sm">
          <Loader size="sm" />
          <Text size="sm" c="dimmed">
            Загрузка профиля...
          </Text>
        </Group>
      </Container>
    );
  }

  if (isError) {
    return (
      <Container size="md" py="xl">
        <Alert color="red" title="Ошибка загрузки профиля">
          {error instanceof Error ? error.message : 'Неизвестная ошибка'}
        </Alert>
      </Container>
    );
  }

  return (
    <Container size="md" py="xl">
      <Stack gap="lg">
        {actionError && (
          <Alert color="red" withCloseButton onClose={() => setActionError(null)}>
            {actionError}
          </Alert>
        )}

        {/* Шапка профиля */}
        <Paper withBorder p="lg" radius="md">
          <Group justify="space-between" align="center" wrap="wrap" gap="md">
            <Group gap="md">
              <Avatar size={64} radius="xl" variant="outline">
                {initials}
              </Avatar>

              <Box>
                <Title order={2}>{displayName}</Title>
                <Text size="sm" c="dimmed">
                  {displayEmail}
                </Text>
                <Badge mt={6} variant="outline" size="sm">
                  Активный аккаунт
                </Badge>
              </Box>
            </Group>

            <Group gap="xs">
              <Button variant="default" onClick={handleOpenEdit}>
                Редактировать профиль
              </Button>
              <Button variant="default" loading={isSigningOut} onClick={handleSignOut}>
                Выйти
              </Button>
            </Group>
          </Group>
        </Paper>

        {/* Основная информация и сводка */}
        <Grid gutter="lg">
          <Grid.Col span={{ base: 12, md: 8 }}>
            <Paper withBorder p="lg" radius="md" h="100%">
              <Title order={4} mb="md">
                Данные аккаунта
              </Title>

              <Stack gap="sm">
                <Group
                  justify="space-between"
                  py="xs"
                  style={{ borderBottom: '1px solid var(--mantine-color-default-border)' }}
                >
                  <Text size="sm" c="dimmed">
                    Имя
                  </Text>
                  <Text size="sm" fw={500}>
                    {displayName}
                  </Text>
                </Group>

                <Group
                  justify="space-between"
                  py="xs"
                  style={{ borderBottom: '1px solid var(--mantine-color-default-border)' }}
                >
                  <Text size="sm" c="dimmed">
                    Email
                  </Text>
                  <Text size="sm" fw={500}>
                    {displayEmail}
                  </Text>
                </Group>

                <Group
                  justify="space-between"
                  py="xs"
                  style={{ borderBottom: '1px solid var(--mantine-color-default-border)' }}
                >
                  <Text size="sm" c="dimmed">
                    ID пользователя
                  </Text>
                  <Text size="xs" ff="monospace">
                    {displayId}
                  </Text>
                </Group>

                <Group justify="space-between" py="xs">
                  <Text size="sm" c="dimmed">
                    Дата регистрации
                  </Text>
                  <Text size="sm" fw={500}>
                    {createdAt}
                  </Text>
                </Group>
              </Stack>
            </Paper>
          </Grid.Col>

          <Grid.Col span={{ base: 12, md: 4 }}>
            <Paper withBorder p="lg" radius="md" h="100%">
              <Title order={4} mb="md">
                Сводка
              </Title>

              <Stack gap="sm">
                <Paper withBorder p="sm" radius="sm">
                  <Text size="xs" c="dimmed">
                    Авто в гараже
                  </Text>
                  <Text size="xl" fw={700} mt={4}>
                    0
                  </Text>
                </Paper>

                <Paper withBorder p="sm" radius="sm">
                  <Text size="xs" c="dimmed">
                    Активная сессия
                  </Text>
                  <Text size="sm" fw={500} mt={4}>
                    {session?.session ? 'Подтверждена' : 'Не активна'}
                  </Text>
                </Paper>
              </Stack>
            </Paper>
          </Grid.Col>
        </Grid>

        {/* Безопасность / Сессии */}
        <Paper withBorder p="lg" radius="md">
          <Title order={4}>Безопасность и сессии</Title>
          <Text size="sm" c="dimmed" mt={4}>
            Управление текущей сессией аккаунта.
          </Text>

          <Paper withBorder p="md" radius="sm" mt="md">
            <Group justify="space-between" align="center" wrap="wrap" gap="sm">
              <Box>
                <Text size="sm" fw={500}>
                  Текущее устройство / браузер
                </Text>
                <Text size="xs" c="dimmed">
                  Последнее обновление: {updatedAt}
                </Text>
              </Box>

              <Button size="xs" variant="default" loading={isSigningOut} onClick={handleSignOut}>
                Завершить сессию
              </Button>
            </Group>
          </Paper>
        </Paper>
      </Stack>

      {/* Модалка редактирования имени */}
      <Modal opened={opened} onClose={close} title="Редактировать профиль" centered>
        <form onSubmit={handleSaveProfile}>
          <Stack gap="md">
            <TextInput
              label="Имя"
              placeholder="Введите имя"
              value={nameInput}
              onChange={(e) => setNameInput(e.currentTarget.value)}
              required
            />

            <Group justify="flex-end" gap="xs">
              <Button variant="default" onClick={close} disabled={isSaving}>
                Отмена
              </Button>
              <Button type="submit" loading={isSaving}>
                Сохранить
              </Button>
            </Group>
          </Stack>
        </form>
      </Modal>
    </Container>
  );
}
