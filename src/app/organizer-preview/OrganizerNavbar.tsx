
"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronDown, UserRound } from "lucide-react";
import { useAuthStore } from "@/store/useAuthStore";

export default function OrganizerNavbar() {
  const [showAccountMenu, setShowAccountMenu] = useState(false);

  const username = useAuthStore((state) => state.username);
  const role = useAuthStore((state) => state.role);

  return (
    <header className="relative z-30 h-[76px] w-full border-b border-[#E7ECF7] bg-white">
      <div className="flex h-full items-center justify-between gap-4 px-5 md:px-8">
        <div className="flex items-center gap-8">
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

          <nav className="hidden items-center gap-6 sm:flex">
            <Link
              href="/events"
              className="text-[13px] font-medium text-[#061B3A] hover:text-[#FE650E]"
            >
              Explore Events
            </Link>

            <Link
              href="/help"
              className="text-[13px] font-medium text-[#061B3A] hover:text-[#FE650E]"
            >
              Help
            </Link>
          </nav>
        </div>

        <div className="relative">
          <button
            type="button"
            onClick={() => setShowAccountMenu((previous) => !previous)}
            aria-expanded={showAccountMenu}
            aria-haspopup="menu"
            className="flex items-center gap-2 rounded-full border border-[#E2E8F5] bg-[#F0F4FF] px-2 py-1.5"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#FE650E] text-white">
              <UserRound size={17} />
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

            <ChevronDown size={14} className="text-[#061B3A]" />
          </button>

          {showAccountMenu && (
            <div
              role="menu"
              className="absolute right-0 top-[calc(100%+8px)] z-50 w-[210px] rounded-lg border border-[#E7ECF7] bg-white p-2 shadow-lg"
            >
              <Link
                role="menuitem"
                href="/organizer/profile"
                onClick={() => setShowAccountMenu(false)}
                className="block rounded-md px-3 py-2 text-sm hover:bg-[#F0F4FF]"
              >
                My Account
              </Link>

              <Link
                role="menuitem"
                href="/organizer-preview/dashboard"
                onClick={() => setShowAccountMenu(false)}
                className="block rounded-md px-3 py-2 text-sm hover:bg-[#F0F4FF]"
              >
                Organizer Dashboard
              </Link>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
