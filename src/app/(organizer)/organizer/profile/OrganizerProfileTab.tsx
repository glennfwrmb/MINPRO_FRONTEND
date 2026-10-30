
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function OrganizerProfileTabs() {
  const pathname = usePathname();

  const tabs = [
    {
      label: "Profile",
      href: "/organizer/profile",
    },
    {
      label: "Bank Account",
      href: "/organizer/profile/bank-account",
    },
    {
      label: "Security & Password",
      href: "/organizer/profile/security",
    },
  ];

  return (
    <nav className="flex flex-wrap items-center gap-[36px]">
      {tabs.map((tab) => {
        const isActive = pathname === tab.href;

        return (
          <Link
            key={tab.href}
            href={tab.href}
            className={
              isActive
                ? "border-b-[3px] border-[#FE650E] pb-[15px] text-[13px] font-bold text-[#071B3A]"
                : "pb-[18px] text-[13px] font-medium text-[#44474E] hover:text-[#FE650E]"
            }
          >
            {tab.label}
          </Link>
        );
      })}
    </nav>
  );
}
