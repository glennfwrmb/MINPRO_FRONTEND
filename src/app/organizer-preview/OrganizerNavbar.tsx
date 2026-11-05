
"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import axios from "axios";
import { toast } from "react-toastify";
import {
  ChevronDown,
  UserRound,
  LayoutDashboard,
  ShieldCheck,
  LogOut,
} from "lucide-react";
import { useAuthStore } from "@/store/useAuthStore";
import { axiosInstance } from "@/lib/axios-instance.lib";

type OrganizerProfileData = {
  logoUrl: string | null;
};

type ProfileApiResponse = {
  success: boolean;
  message: string;
  data: OrganizerProfileData;
};

export default function OrganizerNavbar() {
  const router = useRouter();
  const queryClient = useQueryClient();

  const [showAccountMenu, setShowAccountMenu] = useState(false);
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  const username = useAuthStore((state) => state.username);
  const role = useAuthStore((state) => state.role);
  const isChecked = useAuthStore((state) => state.isChecked);
  const clearAuth = useAuthStore((state) => state.clearAuth);

  const { data: organizerProfile } = useQuery({
    queryKey: ["organizer", "profile"],
    enabled: isChecked && role === "EO",
    queryFn: async (): Promise<OrganizerProfileData | null> => {
      try {
        const response = await axiosInstance.get<ProfileApiResponse>(
          "/api/v1/profiles/organizer",
        );

        return response.data.data;
      } catch (error) {
        if (
          axios.isAxiosError(error) &&
          error.response?.status === 404
        ) {
          return null;
        }

        throw error;
      }
    },
    retry: false,
  });

  const logoUrl = organizerProfile?.logoUrl;

  const handleLogout = async () => {
    if (isLoggingOut) return;

    setIsLoggingOut(true);

    try {
      await axiosInstance.post("/api/v1/auth/logout");

      await queryClient.cancelQueries();
      queryClient.clear();

      clearAuth();
      setShowAccountMenu(false);

      toast.success("Logged out successfully");

      router.replace("/login");
    } catch {
      toast.error("Logout failed. Please try again.");
    } finally {
      setIsLoggingOut(false);
    }
  };

  return (
    <header className="relative z-30 h-[76px] w-full border-b border-[#E7ECF7] bg-white">
      <div className="flex h-full items-center justify-between gap-4 px-5 md:px-8">
        <Link href="/" aria-label="Jövlen Home" className="shrink-0">
          <Image
            src="/jovlen-sporty-logo.png"
            alt="Jövlen"
            width={110}
            height={40}
            priority
            className="h-auto w-[100px] object-contain"
          />
        </Link>

        <div className="relative">
          <button
            type="button"
            onClick={() => setShowAccountMenu((previous) => !previous)}
            aria-expanded={showAccountMenu}
            aria-haspopup="menu"
            className="flex items-center gap-2 rounded-full border border-[#E2E8F5] bg-[#F0F4FF] px-2 py-1.5 cursor-pointer"
          >
            <span className="flex h-8 w-8 shrink-0 items-center justify-center overflow-hidden rounded-full bg-[#EFF4FF]">
              {logoUrl ? (
                <img
                  src={logoUrl}
                  alt="Organization Logo"
                  className="h-full w-full object-cover"
                />
              ) : (
                <UserRound size={17} className="text-[#FE650E]" />
              )}
            </span>

            <span className="hidden text-left sm:block">
              <span className="block text-[12px] font-bold text-[#061B3A]">
                {username || ""}
              </span>
            </span>

            {role === "EO" && (
              <span className="hidden rounded bg-[#061B3A] px-2 py-1 text-[9px] font-bold text-white lg:block">
                EVENT ORGANIZER
              </span>
            )}

            <ChevronDown
              size={14}
              className={`text-[#061B3A] transition-transform duration-200 ${
                showAccountMenu ? "rotate-180" : ""
              }`}
            />
          </button>

          {showAccountMenu && (
            <>
              <button
                type="button"
                aria-label="Close account menu"
                onClick={() => setShowAccountMenu(false)}
                className="fixed inset-0 z-40 cursor-default"
              />

              <div
                role="menu"
                className="absolute right-0 top-[calc(100%+8px)] z-50 w-60 rounded-xl border border-[#EFF4FF] bg-white p-2 shadow-[0px_8px_24px_0px_#061B3A1A]"
              >
                <Link
                  href="/organizer-preview/dashboard"
                  role="menuitem"
                  onClick={() => setShowAccountMenu(false)}
                  className="flex items-center gap-x-3 rounded-lg px-3 py-3 text-sm font-semibold text-[#061B3A] transition-colors hover:bg-[#EFF4FF]"
                >
                  <LayoutDashboard
                    size={18}
                    className="text-[#52688C]"
                  />
                  My Dashboard
                </Link>

                <Link
                  href="/organizer/profile"
                  role="menuitem"
                  onClick={() => setShowAccountMenu(false)}
                  className="flex items-center gap-x-3 rounded-lg px-3 py-3 text-sm font-semibold text-[#061B3A] transition-colors hover:bg-[#EFF4FF]"
                >
                  <UserRound
                    size={18}
                    className="text-[#52688C]"
                  />
                  My Account
                </Link>

                <Link
                  href="/organizer/profile/security-password"
                  role="menuitem"
                  onClick={() => setShowAccountMenu(false)}
                  className="flex items-center gap-x-3 rounded-lg px-3 py-3 text-sm font-semibold text-[#061B3A] transition-colors hover:bg-[#EFF4FF]"
                >
                  <ShieldCheck
                    size={18}
                    className="text-[#52688C]"
                  />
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
                  {isLoggingOut ? "Logging out..." : "Logout"}
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
