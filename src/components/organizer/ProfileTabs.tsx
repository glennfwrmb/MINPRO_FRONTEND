
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { UserRound, Ticket, LockKeyhole } from "lucide-react";

export default function OrganizerProfileTabs() {
  const pathname = usePathname();

  return (
    <nav className="flex flex-wrap items-center gap-[36px]">
      {/* Profile */}
      <Link
        href="/organizer/profile"
        className={
          pathname === "/organizer/profile"
            ? "border-b-[3px] border-[#FE650E] pb-[15px] text-[13px] font-bold text-[#071B3A]"
            : "pb-[18px] text-[13px] font-medium text-[#44474E] hover:text-[#FE650E]"
        }
      >
        Profile
      </Link>

      {/* Coupons & Rewards */}
      <Link
        href="/organizer/profile/coupons"
        className={
          pathname === "/organizer/profile/coupons"
            ? "border-b-[3px] border-[#FE650E] pb-[15px] text-[13px] font-bold text-[#071B3A]"
            : "pb-[18px] text-[13px] font-medium text-[#44474E] hover:text-[#FE650E]"
        }
      >
        Coupons &amp; Rewards
      </Link>

      {/* Security & Password */}
      <Link
        href="/organizer/profile/security"
        className={
          pathname === "/organizer/profile/security"
            ? "border-b-[3px] border-[#FE650E] pb-[15px] text-[13px] font-bold text-[#071B3A]"
            : "pb-[18px] text-[13px] font-medium text-[#44474E] hover:text-[#FE650E]"
        }
      >
        Security &amp; Password
      </Link>
    </nav>
  );
}
