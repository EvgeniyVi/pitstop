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
import { PITSTOP_COLORS } from '@/lib/colors';
import { formatDate, getInitials } from './helpers';
import { email } from 'better-auth';

const cardStyle = {
  backgroundColor: PITSTOP_COLORS.surfaceCard,
  borderColor: PITSTOP_COLORS.border,
};

const innerCardStyle = {
  backgroundColor: PITSTOP_COLORS.surfaceInner,
  borderColor: PITSTOP_COLORS.border,
};

export default function ProfilePage() {
  const router = useRouter();
  const queryClient = useQueryClient();

  const { data: session, isPending: isSessionPending } = useSession();
  const userId = session?.user?.id;
  const { data: user, isPending, isError, error } = useUserById(userId);

  const [opened, { open, close }] = useDisclosure(false);
  const [nameInput, setNameInput] = useState('');
  const [emailInput, setEmailInput] = useState('');
  const [isSaving, setIsSaving] = useState(false);
  const [isSigningOut, setIsSigningOut] = useState(false);
  const [actionError, setActionError] = useState<string | null>(null);

  const displayName = user?.name ?? session?.user?.name ?? 'Unnamed Driver';
  const displayEmail = user?.email ?? session?.user?.email ?? '—';
  const displayId = user?.id ?? userId ?? '—';
  const createdAt = formatDate(user?.createdAt);
  const updatedAt = formatDate(user?.updatedAt);
  const initials = getInitials(displayName);

  useEffect(() => {
    setNameInput(user?.name ?? session?.user?.name ?? '');
    setEmailInput(user?.email ?? session?.user?.email ?? '');
  }, [user?.name, session?.user?.name]);

  const handleOpenEdit = () => {
    setActionError(null);
    setNameInput(displayName === 'Unnamed Driver' ? '' : displayName);
    setEmailInput(displayName === '' ? '' : displayEmail);
    open();
  };

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = nameInput.trim();
    const trimmedEmail = emailInput.trim();

    if (!trimmedName || !trimmedEmail) {
      setActionError('Please enter a value');
      return;
    }

    setIsSaving(true);
    setActionError(null);

    try {
      const { error: updateError } = await authClient.updateUser({
        name: trimmedName,
      });

      // const { error: updateEmailError } = await authClient.changeEmail({
      //   newEmail: trimmedEmail,
      // });

      if (updateError) {
        setActionError(updateError.message || 'Failed to update profile');
        return;
      }
      // if (updateEmailError) {
      //   setActionError(updateEmailError.message || 'Failed to update profile');
      //   return;
      // }

      if (userId) {
        await queryClient.invalidateQueries({ queryKey: ['user', userId] });
      }

      close();
    } catch (err) {
      setActionError(err instanceof Error ? err.message : 'Error saving profile');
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
      setActionError(err instanceof Error ? err.message : 'Failed to sign out');
      setIsSigningOut(false);
    }
  };

  if (isSessionPending || (Boolean(userId) && isPending)) {
    return (
      <Container size="lg" py="md">
        <Group gap="sm">
          <Loader size="sm" color={PITSTOP_COLORS.accentOrange} />
          <Text size="sm" c="dimmed">
            Loading profile...
          </Text>
        </Group>
      </Container>
    );
  }

  if (isError) {
    return (
      <Container size="lg" py="md">
        <Alert color="red" variant="light" title="Failed to load profile">
          {error instanceof Error ? error.message : 'Unknown error'}
        </Alert>
      </Container>
    );
  }

  return (
    <Container size="lg" py="xs">
      <Stack gap="lg">
        {actionError && (
          <Alert color="red" variant="light" withCloseButton onClose={() => setActionError(null)}>
            {actionError}
          </Alert>
        )}

        {/* Profile Header */}
        <Paper withBorder p="lg" radius="md" style={cardStyle}>
          <Group justify="space-between" align="center" wrap="wrap" gap="md">
            <Group gap="md">
              <Avatar
                size={64}
                radius="md"
                styles={{
                  root: {
                    backgroundColor: PITSTOP_COLORS.accentOrangeSoftBg,
                    border: `1px solid ${PITSTOP_COLORS.accentOrangeBorder}`,
                  },
                  placeholder: {
                    color: PITSTOP_COLORS.accentOrange,
                    fontWeight: 700,
                    fontSize: 20,
                  },
                }}
              >
                {initials}
              </Avatar>

              <Box>
                <Group gap="xs" align="center">
                  <Title order={2} c={PITSTOP_COLORS.textPrimary}>
                    {displayName}
                  </Title>
                  <Badge
                    variant="dot"
                    color="teal"
                    size="sm"
                    styles={{
                      root: {
                        backgroundColor: PITSTOP_COLORS.successSoftBg,
                        borderColor: PITSTOP_COLORS.successBorder,
                        color: PITSTOP_COLORS.successText,
                      },
                    }}
                  >
                    Active Account
                  </Badge>
                </Group>

                <Text size="sm" c="dimmed" mt={2}>
                  {displayEmail}
                </Text>
              </Box>
            </Group>

            <Group gap="xs">
              <Button
                onClick={handleOpenEdit}
                styles={{
                  root: {
                    backgroundColor: PITSTOP_COLORS.accentOrange,
                    color: PITSTOP_COLORS.textPrimary,
                  },
                }}
              >
                Edit Profile
              </Button>
              <Button
                variant="subtle"
                color="gray"
                loading={isSigningOut}
                onClick={handleSignOut}
                styles={{
                  root: {
                    backgroundColor: PITSTOP_COLORS.surfaceButton,
                    border: `1px solid ${PITSTOP_COLORS.borderSubtle}`,
                    color: PITSTOP_COLORS.textSecondary,
                  },
                }}
              >
                Sign Out
              </Button>
            </Group>
          </Group>
        </Paper>

        {/* Account Details & Summary */}
        <Grid gutter="lg">
          <Grid.Col span={{ base: 12, md: 8 }}>
            <Paper withBorder p="lg" radius="md" h="100%" style={cardStyle}>
              <Title order={4} c={PITSTOP_COLORS.textPrimary} mb="md">
                Account Specification
              </Title>

              <Stack gap="xs">
                <Group
                  justify="space-between"
                  py="sm"
                  style={{ borderBottom: `1px solid ${PITSTOP_COLORS.border}` }}
                >
                  <Text size="sm" c="dimmed">
                    Name
                  </Text>
                  <Text size="sm" fw={600} c={PITSTOP_COLORS.textSecondary}>
                    {displayName}
                  </Text>
                </Group>

                <Group
                  justify="space-between"
                  py="sm"
                  style={{ borderBottom: `1px solid ${PITSTOP_COLORS.border}` }}
                >
                  <Text size="sm" c="dimmed">
                    Email
                  </Text>
                  <Text size="sm" fw={500} c={PITSTOP_COLORS.textSecondary}>
                    {displayEmail}
                  </Text>
                </Group>

                <Group
                  justify="space-between"
                  py="sm"
                  style={{ borderBottom: `1px solid ${PITSTOP_COLORS.border}` }}
                >
                  <Text size="sm" c="dimmed">
                    User ID
                  </Text>
                  <Text size="xs" ff="monospace" c={PITSTOP_COLORS.textMuted}>
                    {displayId}
                  </Text>
                </Group>

                <Group justify="space-between" py="sm">
                  <Text size="sm" c="dimmed">
                    Registered
                  </Text>
                  <Text size="sm" fw={500} c={PITSTOP_COLORS.textSecondary}>
                    {createdAt}
                  </Text>
                </Group>
              </Stack>
            </Paper>
          </Grid.Col>

          <Grid.Col span={{ base: 12, md: 4 }}>
            <Paper withBorder p="lg" radius="md" h="100%" style={cardStyle}>
              <Title order={4} c={PITSTOP_COLORS.textPrimary} mb="md">
                Summary
              </Title>

              <Stack gap="sm">
                <Paper withBorder p="md" radius="sm" style={innerCardStyle}>
                  <Text size="xs" c="dimmed" tt="uppercase" fw={600}>
                    Cars in Garage
                  </Text>
                  <Text size="xl" fw={700} ff="monospace" c={PITSTOP_COLORS.textPrimary} mt={4}>
                    00
                  </Text>
                </Paper>

                <Paper withBorder p="md" radius="sm" style={innerCardStyle}>
                  <Text size="xs" c="dimmed" tt="uppercase" fw={600}>
                    Session Status
                  </Text>
                  <Text
                    size="sm"
                    fw={600}
                    c={session?.session ? PITSTOP_COLORS.successText : 'dimmed'}
                    mt={6}
                  >
                    {session?.session ? 'Active' : 'Inactive'}
                  </Text>
                </Paper>
              </Stack>
            </Paper>
          </Grid.Col>
        </Grid>

        {/* Security & Sessions */}
        <Paper withBorder p="lg" radius="md" style={cardStyle}>
          <Title order={4} c={PITSTOP_COLORS.textPrimary}>
            Security & Sessions
          </Title>
          <Text size="sm" c="dimmed" mt={4}>
            Manage your current account session.
          </Text>

          <Paper withBorder p="md" radius="sm" mt="md" style={innerCardStyle}>
            <Group justify="space-between" align="center" wrap="wrap" gap="sm">
              <Box>
                <Text size="sm" fw={600} c={PITSTOP_COLORS.textSecondary}>
                  Current Device / Browser
                </Text>
                <Text size="xs" c="dimmed" mt={2}>
                  Last updated: {updatedAt}
                </Text>
              </Box>

              <Button
                size="xs"
                variant="outline"
                color="red"
                loading={isSigningOut}
                onClick={handleSignOut}
              >
                Terminate Session
              </Button>
            </Group>
          </Paper>
        </Paper>
      </Stack>

      {/* Edit Profile Modal */}
      <Modal
        opened={opened}
        onClose={close}
        title="Edit Profile"
        centered
        styles={{
          content: {
            backgroundColor: PITSTOP_COLORS.surfaceCard,
            border: `1px solid ${PITSTOP_COLORS.border}`,
          },
          header: {
            backgroundColor: PITSTOP_COLORS.surfaceCard,
            color: PITSTOP_COLORS.textPrimary,
          },
          title: { color: PITSTOP_COLORS.textPrimary, fontWeight: 700 },
        }}
      >
        <form onSubmit={handleSaveProfile}>
          <Stack gap="md">
            <TextInput
              label="Name"
              placeholder="Enter your name"
              value={nameInput}
              onChange={(e) => setNameInput(e.currentTarget.value)}
              styles={{
                label: { color: PITSTOP_COLORS.textSecondary, marginBottom: 4 },
                input: {
                  backgroundColor: PITSTOP_COLORS.surfaceInner,
                  borderColor: PITSTOP_COLORS.border,
                  color: PITSTOP_COLORS.textPrimary,
                },
              }}
              required
            />
            {/* <TextInput
              label="Email"
              placeholder="Enter your new email"
              value={emailInput}
              onChange={(e) => setEmailInput(e.currentTarget.value)}
              styles={{
                label: { color: PITSTOP_COLORS.textSecondary, marginBottom: 4 },
                input: {
                  backgroundColor: PITSTOP_COLORS.surfaceInner,
                  borderColor: PITSTOP_COLORS.border,
                  color: PITSTOP_COLORS.textPrimary,
                },
              }}
              required
            /> */}

            <Group justify="flex-end" gap="xs">
              <Button
                variant="subtle"
                color="gray"
                onClick={close}
                disabled={isSaving}
                styles={{ root: { color: PITSTOP_COLORS.textMuted } }}
              >
                Cancel
              </Button>
              <Button
                type="submit"
                loading={isSaving}
                styles={{
                  root: {
                    backgroundColor: PITSTOP_COLORS.accentOrange,
                    color: PITSTOP_COLORS.textPrimary,
                  },
                }}
              >
                Save
              </Button>
            </Group>
          </Stack>
        </form>
      </Modal>
    </Container>
  );
}
