"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ChevronDown,
  ChevronRight,
  UserRound,
} from "lucide-react";

import OrganizerProfileTabs from "@/components/organizer/ProfileTabs";

export default function OrganizerProfileLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [showAccountMenu, setShowAccountMenu] = useState(false);
  const pathname = usePathname();

  const subtitle =
    pathname === "/organizer/profile"
      ? "Manage your organization profile and account information."
      : "Manage your organizer profile, event vouchers, and security settings.";

  return (
    <div
      className="min-h-screen bg-[#F7F8FC] text-[#071B3A]"
      style={{ fontFamily: '"Plus Jakarta Sans", sans-serif' }}
    >
      {/* ================= HEADER ================= */}

      <header className="relative z-20 w-full border-b border-[#EDF0F7] bg-white">
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-10 lg:px-16">
          <div className="flex items-center gap-9">
            <Link href="/" className="flex items-center gap-2.5">
              <div className="flex h-10 w-10 items-center justify-center rounded-[10px] bg-[#071B3A] text-[16px] font-extrabold italic text-white">
                JL
              </div>

              <span className="text-[20px] font-extrabold tracking-[-0.5px] text-[#071B3A]">
                Jovlen
              </span>
            </Link>

            <nav className="hidden items-center gap-7 md:flex">
              <Link
                href="/events"
                className="text-[13px] font-medium text-[#44474E] hover:text-[#FE650E]"
              >
                Explore Events
              </Link>

              <Link
                href="/help"
                className="text-[13px] font-medium text-[#44474E] hover:text-[#FE650E]"
              >
                Help
              </Link>
            </nav>
          </div>

          <div className="relative">
            <button
              type="button"
              onClick={() =>
                setShowAccountMenu((previous) => !previous)
              }
              aria-expanded={showAccountMenu}
              className="flex items-center gap-[10px] rounded-full border border-[#E2E8F5] bg-[#F0F4FF] px-[12px] py-[8px]"
            >
              <div className="flex h-[30px] w-[30px] items-center justify-center rounded-full bg-[#FE650E] text-white">
                <UserRound size={16} />
              </div>

              <span className="hidden text-[12px] font-semibold text-[#071B3A] sm:block">
                Apex Marathon Organizers
              </span>

              <span className="hidden rounded-full bg-[#071B3A] px-[8px] py-[4px] text-[9px] font-bold tracking-[0.4px] text-white lg:block">
                EVENT ORGANIZER
              </span>

              <ChevronDown
                size={14}
                className="text-[#071B3A]"
              />
            </button>

            {showAccountMenu && (
              <div className="absolute right-0 top-[calc(100%+8px)] z-30 w-[220px] rounded-[10px] border border-[#EDF0F7] bg-white p-[8px] shadow-lg">
                <Link
                  href="/organizer/profile"
                  onClick={() => setShowAccountMenu(false)}
                  className="block rounded-[6px] px-[12px] py-[10px] text-[13px] hover:bg-[#F0F4FF]"
                >
                  My Account
                </Link>

                <Link
                  href="/organizer"
                  onClick={() => setShowAccountMenu(false)}
                  className="block rounded-[6px] px-[12px] py-[10px] text-[13px] hover:bg-[#F0F4FF]"
                >
                  Organizer Dashboard
                </Link>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* ================= ACCOUNT HEADER ================= */}

      <section className="border-b border-[#EDF0F7] bg-white">
        <div className="mx-auto max-w-[1152px] px-[24px] pt-[24px] lg:px-[0px]">
          {/* BREADCRUMB */}

          <div className="mb-[10px] flex items-center gap-[5px] text-[12px] text-[#64748B]">
            <Link href="/" className="hover:text-[#FE650E]">
              Home
            </Link>

            <ChevronRight size={12} />

            <span>My Account</span>
          </div>

          {/* TITLE + ROLE */}

          <div className="flex flex-wrap items-center gap-[12px]">
            <h1 className="text-[28px] font-extrabold tracking-[-0.7px] text-[#071B3A]">
              My Account
            </h1>

            <span className="rounded-full bg-[#071B3A] px-[10px] py-[5px] text-[10px] font-bold tracking-[0.5px] text-white">
              EVENT ORGANIZER
            </span>
          </div>

          {/* DESCRIPTION */}

          <p className="mt-[5px] text-[13px] text-[#64748B]">
            {subtitle}
          </p>

          {/* ================= PROFILE TABS ================= */}

          <div className="mt-[30px]">
            <OrganizerProfileTabs />
          </div>
        </div>
      </section>

      {/* ================= PAGE CONTENT ================= */}

      {children}
    </div>
  );
}