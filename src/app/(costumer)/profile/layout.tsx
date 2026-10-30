
"use client";

import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ChevronDown,
  UserRound,
  Tag,
  Ticket,
  History,
} from "lucide-react";

const tabs = [
  {
    label: "Profile",
    href: "/profile",
    icon: UserRound,
  },
  {
    label: "Referrals & Points",
    href: "/profile/referrals",
    icon: Tag,
  },
  {
    label: "Coupons & Rewards",
    href: "/profile/coupons",
    icon: Ticket,
  },
  {
    label: "Security & Password",
    href: "/profile/SecurityPassword",
    icon: History,
  },
];

export default function ProfileLayout({
  children,
}: {
  children: ReactNode;
}) {
  const pathname = usePathname();

  return (
    <div className="min-h-screen bg-[#F6F8FF] font-['Plus_Jakarta_Sans',Arial,sans-serif] text-[#061B3A]">
      {/* CUSTOMER HEADER */}
      <header className="h-[68px] w-full border-b border-[#061B3A]/[0.06] bg-white">
        <div className="mx-auto flex h-full w-full items-center justify-between px-6">
          {/* LOGO */}
          <Link href="/" className="flex shrink-0 items-center">
            <Image
              src="/jovlen-sporty-logo.png"
              alt="Jövlen"
              width={112}
              height={30}
              priority
              className="h-auto w-[112px] object-contain"
            />
          </Link>

          {/* NAVIGATION */}
          <nav className="ml-8 flex flex-1 items-center gap-6">
            <Link
              href="/events"
              className="text-xs font-medium text-[#061B3A]"
            >
              Explore Events
            </Link>

            <Link
              href="/help"
              className="text-xs font-medium text-[#061B3A]"
            >
              Help
            </Link>
          </nav>

          {/* ACCOUNT */}
          <div className="flex shrink-0 items-center gap-2 rounded-full bg-[#EEF3FF] px-2 py-1">
            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#A84B0B] text-white">
              <UserRound size={12} strokeWidth={2} />
            </span>

            <span className="text-xs font-bold text-[#061B3A]">
              Alex Pratama
            </span>

            <span className="rounded-full bg-[#061B3A] px-[6px] py-[2px] text-[10px] font-bold text-white">
              CUSTOMER
            </span>

            <ChevronDown size={12} />
          </div>
        </div>
      </header>

      {/* MAIN CONTENT */}
      <main className="mx-auto w-full max-w-[1280px] px-4 py-8 sm:px-6 lg:px-8">
        {/* BREADCRUMB */}
        <div className="mb-6">
          <p className="text-xs text-[#52688C]">
            <Link href="/" className="hover:underline">
              Home
            </Link>

            <span className="mx-2">›</span>

            <span className="font-semibold text-[#061B3A]">
              My Account
            </span>
          </p>

          {/* TITLE */}
          <div className="mt-3 flex flex-wrap items-center gap-3">
            <h1 className="text-3xl font-extrabold tracking-tight">
              My Account
            </h1>

            <span className="rounded-full bg-[#061B3A] px-2 py-1 text-[10px] font-bold text-white">
              CUSTOMER
            </span>
          </div>

          <p className="mt-1 text-sm text-[#52688C]">
            Manage your customer profile, referrals, reward coupons,
            and security.
          </p>
        </div>

        {/* PROFILE TABS */}
        <nav className="mb-6 flex flex-wrap items-center gap-x-7 gap-y-2 rounded-xl border border-[#EDF0F7] bg-white px-4 py-3 shadow-sm">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = pathname === tab.href;

            return (
              <Link
                key={tab.href}
                href={tab.href}
                className={`flex items-center gap-2 border-b-2 pb-2 text-xs transition ${
                  isActive
                    ? "border-[#FF650F] font-semibold text-[#FF650F]"
                    : "border-transparent text-[#52688C] hover:text-[#FF650F]"
                }`}
              >
                <Icon size={13} />
                {tab.label}
              </Link>
            );
          })}
        </nav>

        {/* HALAMAN YANG AKTIF */}
        {children}
      </main>
    </div>
  );
}
