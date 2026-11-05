
'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useQueryClient } from '@tanstack/react-query';
import { toast } from 'react-toastify';

import { useSession } from '@/features/auth/hooks/useSession';
import { useAuthStore } from '@/store/useAuthStore';
import { axiosInstance } from '@/lib/axios-instance.lib';

export default function AuthSync() {
  const router = useRouter();
  const queryClient = useQueryClient();

  const { data, isSuccess, isError, error } = useSession();

  const setAuth = useAuthStore((state) => state.setAuth);
  const clearAuth = useAuthStore((state) => state.clearAuth);

  useEffect(() => {
    if (isSuccess && data) {
      setAuth({
        username: data.username ?? data.email.split('@')[0],
        email: data.email,
        role: data.role,
      });

      return;
    }

    if (isError) {
      const previousRole = useAuthStore.getState().role;

      clearAuth();

      // Notifikasi hanya untuk sesi yang sebelumnya aktif.
      if (previousRole) {
        toast.info('Sesi kamu sudah habis, silakan login ulang', {
          toastId: 'session-expired',
        });

        router.replace('/login');
      }

      return;
    }

    if (isSuccess && !data) {
      clearAuth();
    }
  }, [data, isSuccess, isError, setAuth, clearAuth, router]);

  useEffect(() => {
    const interceptorId = axiosInstance.interceptors.response.use(
      (response) => response,
      (error) => {
        if (
          error?.response?.status === 401 &&
          !error?.config?.url?.startsWith('/api/v1/auth/me')
        ) {
          queryClient.invalidateQueries({
            queryKey: ['auth', 'me'],
          });
        }

        return Promise.reject(error);
      },
    );

    return () => {
      axiosInstance.interceptors.response.eject(interceptorId);
    };
  }, [queryClient]);

  return null;
}
