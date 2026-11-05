'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import axios from 'axios';
import {
  ChevronDown,
  LayoutDashboard,
  LogOut,
  ShieldCheck,
  UserRound,
} from 'lucide-react';
import { toast } from 'react-toastify';
import { useAuthStore } from '@/store/useAuthStore';
import { axiosInstance } from '@/lib/axios-instance.lib';

type OrganizerProfileData = {
  organizationName: string;
  logoUrl: string | null;
};

type ProfileApiResponse = {
  success: boolean;
  message: string;
  data: OrganizerProfileData;
};

export default function OrganizerHeader() {
  const queryClient = useQueryClient();
  const router = useRouter();

  const clearAuth = useAuthStore((state) => state.clearAuth);
  const role = useAuthStore((state) => state.role);
  const isChecked = useAuthStore((state) => state.isChecked);

  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  const { data: organizerProfile } = useQuery({
    queryKey: ['organizer', 'profile'],
    enabled: isChecked && role === 'EO',
    queryFn: async (): Promise<OrganizerProfileData | null> => {
      try {
        const response = await axiosInstance.get<ProfileApiResponse>(
          '/api/v1/profiles/organizer',
        );

        return response.data.data;
      } catch (error) {
        if (axios.isAxiosError(error) && error.response?.status === 404) {
          return null;
        }

        throw error;
      }
    },
    retry: false,
  });

  const organizationName =
    organizerProfile?.organizationName || 'Organization Name';

  const logoUrl = organizerProfile?.logoUrl || '';

  const handleLogout = async () => {
    if (isLoggingOut) return;

    setIsLoggingOut(true);

    try {
      await axiosInstance.post('/api/v1/auth/logout');

      await queryClient.cancelQueries();
      queryClient.clear();

      clearAuth();
      setIsDropdownOpen(false);

      toast.success('Logged out successfully');

      router.replace('/login');
    } catch {
      toast.error('Logout failed. Please try again.');
    } finally {
      setIsLoggingOut(false);
    }
  };

  return (
    <header className="fixed top-0 left-0 z-40 flex flex-col items-start w-full h-fit bg-white/90 backdrop-blur-xl shadow-[0px_1px_8px_0px_#061B3A0A]">
      <div className="flex flex-row items-center justify-between w-full h-16 px-8">
        <Link href="/" className="w-10 h-9">
          <img
            src="/jovlen-sporty.svg"
            alt="Jövlen"
            className="w-10 h-9 shrink-0"
          />
        </Link>

        {isChecked && role === 'EO' && (
          <div className="relative">
            <button
              type="button"
              onClick={() => setIsDropdownOpen((prev) => !prev)}
              aria-expanded={isDropdownOpen}
              aria-haspopup="menu"
              className="flex flex-row items-center justify-start w-fit h-10 gap-x-2 pl-4 pr-3 rounded-full bg-[#EFF4FF] cursor-pointer"
            >
              <div className="flex flex-row items-center justify-start w-fit h-8 gap-x-2">
                <div className="flex items-center justify-center w-8 h-8 shrink-0 overflow-hidden rounded-full bg-[#EFF4FF]">
                  {logoUrl ? (
                    <img
                      src={logoUrl}
                      alt="Organization Logo"
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <UserRound size={16} className="text-[#061B3A]" />
                  )}
                </div>

                <div className="flex flex-row items-center justify-start w-fit h-4.5 gap-x-1">
                  <span className="font-sans font-bold text-xs leading-4 tracking-[0.24px] text-[#061B3A]">
                    {organizationName}
                  </span>

                  <div className="flex flex-col items-start justify-start w-fit h-4.5 px-1.5 py-0.5 rounded-full bg-[#061B3A]">
                    <span className="font-sans font-bold text-[10px] leading-3.5 tracking-[0.5px] text-white">
                      EVENT ORGANIZER
                    </span>
                  </div>
                </div>
              </div>

              <ChevronDown
                size={14}
                className={`text-[#061B3A] transition-transform duration-200 ${
                  isDropdownOpen ? 'rotate-180' : ''
                }`}
              />
            </button>

            {isDropdownOpen && (
              <>
                <button
                  type="button"
                  aria-label="Close account menu"
                  onClick={() => setIsDropdownOpen(false)}
                  className="fixed inset-0 z-40 cursor-default"
                />

                <div
                  role="menu"
                  className="absolute right-0 top-12 z-50 w-60 rounded-xl border border-[#EFF4FF] bg-white p-2 shadow-[0px_8px_24px_0px_#061B3A1A]"
                >
                  <Link
                    href="/organizer-preview/dashboard"
                    role="menuitem"
                    onClick={() => setIsDropdownOpen(false)}
                    className="flex items-center gap-x-3 rounded-lg px-3 py-3 text-sm font-semibold text-[#061B3A] transition-colors hover:bg-[#EFF4FF]"
                  >
                    <LayoutDashboard size={18} className="text-[#52688C]" />
                    My Dashboard
                  </Link>

                  <Link
                    href="/organizer/profile"
                    role="menuitem"
                    onClick={() => setIsDropdownOpen(false)}
                    className="flex items-center gap-x-3 rounded-lg px-3 py-3 text-sm font-semibold text-[#061B3A] transition-colors hover:bg-[#EFF4FF]"
                  >
                    <UserRound size={18} className="text-[#52688C]" />
                    My Account
                  </Link>

                  <Link
                    href="/organizer/profile/security-password"
                    role="menuitem"
                    onClick={() => setIsDropdownOpen(false)}
                    className="flex items-center gap-x-3 rounded-lg px-3 py-3 text-sm font-semibold text-[#061B3A] transition-colors hover:bg-[#EFF4FF]"
                  >
                    <ShieldCheck size={18} className="text-[#52688C]" />
                    Security &amp; Password
                  </Link>

                  <div className="my-2 h-px w-full bg-[#EFF4FF]" />

                  <button
                    type="button"
                    role="menuitem"
                    onClick={handleLogout}
                    disabled={isLoggingOut}
                    className="flex w-full items-center gap-x-3 rounded-lg px-3 py-3 text-left text-sm font-semibold text-[#DC2626] transition-colors hover:bg-[#FEF2F2] cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <LogOut size={18} />
                    {isLoggingOut ? 'Logging out...' : 'Logout'}
                  </button>
                </div>
              </>
            )}
          </div>
        )}
      </div>
    </header>
  );
}
