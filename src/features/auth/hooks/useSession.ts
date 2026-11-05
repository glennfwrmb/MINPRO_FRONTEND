
import { useQuery } from '@tanstack/react-query';
import { axiosInstance } from '@/lib/axios-instance.lib';
import { ApiResponse } from '@/types/api-response.type';

export type SessionUser = {
  username: string;
  email: string;
  role: 'CUSTOMER' | 'EO';
  referralCode: string;
  totalPoints: number;
};

// GET /api/v1/auth/me
// Cookie token ikut terkirim otomatis (withCredentials)
// 401 = belum login / token expired
export function useSession() {
  return useQuery({
    queryKey: ['auth', 'me'],

    queryFn: async () => {
      const res = await axiosInstance.get<ApiResponse<SessionUser | null>>(
        '/api/v1/auth/me',
      );

      return res.data.data;
    },

    retry: false,

    // Selama masih login, cek ulang setiap 1 menit
    refetchInterval: (query) =>
      query.state.status === 'success' && query.state.data
        ? 60 * 1000
        : false,
  });
}
