import { api } from '@/lib/axios';
import { userProfile } from '@/app/(interfaces)/user';

export const userService = {
  async getAll(): Promise<userProfile[]> {
    const { data } = await api.get<userProfile[]>('api/users');
    return data;
  },

  async getById(id: string | null): Promise<userProfile> {
    const { data } = await api.get<userProfile>(`api/users/${id}`);
    return data;
  },
};
