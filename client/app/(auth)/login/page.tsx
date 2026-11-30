'use client';

import { useState, FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import {
  Anchor,
  Button,
  Container,
  Paper,
  PasswordInput,
  Stack,
  Text,
  TextInput,
  Title,
  Alert,
} from '@mantine/core';
import './style.css';
import { authClient } from '@/lib/auth-client';
import Link from 'next/link';
import { useForm } from '@mantine/form';
import {
  EMAIL_IS_REQUIRED,
  INVALID_EMAIL,
  PASSWORD_IS_REQUIRED,
  PASSWORD_MUST_BE,
} from '../constants';
import { authValidate } from '../authValidate';
import { LoginValues } from '../interfaces/interface';

interface LoginResponse {
  token?: string;
  user?: {
    id: string;
    email: string;
  };
}

export default function LoginPage() {
  const router = useRouter();

  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const loginForm = useForm({
    mode: 'uncontrolled',
    initialValues: {
      email: '',
      password: '',
    },
    validate: authValidate,
  });

  const handleSubmit = async (values: LoginValues) => {
    setErrorMessage(null);
    setIsSubmitting(true);
    try {
      const { error } = await authClient.signIn.email({
        email: values.email.trim(),
        password: values.password,
      });
      if (error) {
        setErrorMessage(error.message || 'Could not create account');
        return;
      }
      router.push('/garage');
      router.refresh();
    } catch {
      setErrorMessage('An unexpected error occurred. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="auth-page-wrapper">
      <Container size={420} my={60} className="auth-form-container">
        <Title ta="center" order={2}>
          Sign in to Garage
        </Title>
        <Text size="sm" ta="center" mt={6} mb={24}>
          Sign in to manage your maintenance history and find service stations on the map
        </Text>

        <Paper bg="white" withBorder shadow="md" p={30} radius="md">
          <form onSubmit={loginForm.onSubmit(handleSubmit)} noValidate>
            <Stack gap="md">
              {errorMessage && (
                <Alert color="red" variant="light" title="Error">
                  {errorMessage}
                </Alert>
              )}

              <TextInput
                label="Email address"
                placeholder="driver@example.com"
                type="email"
                required
                disabled={isSubmitting}
                {...loginForm.getInputProps('email')}
              />

              <PasswordInput
                label="Password"
                placeholder="Your password"
                required
                disabled={isSubmitting}
                {...loginForm.getInputProps('password')}
              />

              <Button type="submit" fullWidth mt="xl" loading={isSubmitting}>
                Sign In
              </Button>
            </Stack>
          </form>

          <Text c="dimmed" size="sm" ta="center" mt="lg">
            Don&apos;t have an account yet?{' '}
            <Anchor component={Link} href="/register" size="sm" fw={500}>
              Create account
            </Anchor>
          </Text>
        </Paper>
      </Container>
    </div>
  );
}
