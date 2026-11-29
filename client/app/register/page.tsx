'use client';
import { useState } from 'react';
import { Box, Button, PasswordInput, Stack, TextInput } from '@mantine/core';
import { useForm } from '@mantine/form';
import {
  NAME_IS_REQUIRED,
  PASSWORD_IS_REQUIRED,
  CONFIRM_YOUR_PASSWORD,
  EMAIL_IS_REQUIRED,
  INVALID_EMAIL,
  PASSWORD_DO_NOT_MATCH,
  PASSWORD_MUST_BE,
} from './constants';
import { authClient } from '@/lib/auth-client';
import { useRouter } from 'next/navigation';

const Register = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const router = useRouter();
  const registerForm = useForm({
    mode: 'uncontrolled',
    initialValues: {
      name: '',
      email: '',
      password: '',
      confirmPassword: '',
    },
    validate: {
      name: (value) => (value.trim().length > 0 ? null : NAME_IS_REQUIRED),

      email: (value) => {
        const trimmed = value.trim();
        if (!trimmed) return EMAIL_IS_REQUIRED;
        return /^\S+@\S+\.\S+$/.test(trimmed) ? null : INVALID_EMAIL;
      },

      password: (value) => {
        if (!value) return PASSWORD_IS_REQUIRED;
        if (value.length < 8) return PASSWORD_MUST_BE;
        return null;
      },

      confirmPassword: (value, values) => {
        if (!value) return CONFIRM_YOUR_PASSWORD;
        if (value !== values.password) return PASSWORD_DO_NOT_MATCH;
        return null;
      },
    },
  });

  const handleSubmit = async (values: any) => {
    setErrorMessage('');
    setIsSubmitting(true);

    try {
      const { error } = await authClient.signUp.email({
        name: values.name.trim(),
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
    <form onSubmit={registerForm.onSubmit(handleSubmit)} noValidate>
      <Stack gap="md">
        <TextInput
          label="Name"
          placeholder="Alex Driver"
          key={registerForm.key('name')}
          {...registerForm.getInputProps('name')}
          disabled={isSubmitting}
        />

        <TextInput
          label="Email address"
          placeholder="driver@example.com"
          type="email"
          key={registerForm.key('email')}
          {...registerForm.getInputProps('email')}
          disabled={isSubmitting}
        />

        <PasswordInput
          label="Password"
          placeholder="At least 8 characters"
          key={registerForm.key('password')}
          {...registerForm.getInputProps('password')}
          disabled={isSubmitting}
        />

        <PasswordInput
          label="Confirm password"
          placeholder="Repeat your password"
          key={registerForm.key('confirmPassword')}
          {...registerForm.getInputProps('confirmPassword')}
          disabled={isSubmitting}
        />

        <Button type="submit" fullWidth mt="xl" loading={isSubmitting}>
          Create Account
        </Button>
      </Stack>
    </form>
  );
};

export default Register;
