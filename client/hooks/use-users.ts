'use client';

import { useQuery } from '@tanstack/react-query';
import { userService } from '@/services/user.service';

export function useUsers() {
  return useQuery({
    queryKey: ['users'],
    queryFn: userService.getAll,
  });
}

export function useUserById(id?: string | null) {
  return useQuery({
    queryKey:['user', id],
    queryFn: () => userService.getById(id!),
    enabled: Boolean(id),
  });
}
