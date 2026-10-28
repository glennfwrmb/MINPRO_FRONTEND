'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

import { UserRound, Tag, Ticket, History } from 'lucide-react';

export default function ProfileTabs() {
  const pathname = usePathname();

  return (
    <nav className="mb-1 flex flex-wrap items-center gap-x-7 gap-y-1 rounded-xl border border-[#EDF0F7] bg-white px-4 py-3 shadow-sm">
      {/* Profile */}
      <Link
        href="/profile"
        className={`flex items-center gap-2 text-xs ${
          pathname === '/profile'
            ? 'border-b-2 border-[#FF650F] pb-2 font-semibold text-[#FF650F]'
            : 'py-1 text-[#52688C]'
        }`}
      >
        <UserRound size={13} />
        Profile
      </Link>

      {/* Referrals & Points */}
      <Link
        href="/profile/referrals"
        className={`flex items-center gap-2 text-xs ${
          pathname === '/profile/referrals'
            ? 'border-b-2 border-[#FF650F] pb-2 font-semibold text-[#FF650F]'
            : 'py-1 text-[#52688C]'
        }`}
      >
        <Tag size={13} />
        Referrals &amp; Points
      </Link>

      {/* Coupons & Rewards */}
      <Link
        href="/profile/coupons"
        className={`flex items-center gap-2 text-xs ${
          pathname === '/profile/coupons'
            ? 'border-b-2 border-[#FF650F] pb-2 font-semibold text-[#FF650F]'
            : 'py-1 text-[#52688C]'
        }`}
      >
        <Ticket size={13} />
        Coupons &amp; Rewards
      </Link>

      {/* Security & Password */}
      <Link
        href="/profile/SecurityPassword"
        className={`flex items-center gap-2 text-xs ${
          pathname === '/profile/SecurityPassword'
            ? 'border-b-2 border-[#FF650F] pb-2 font-semibold text-[#FF650F]'
            : 'py-1 text-[#52688C]'
        }`}
      >
        <History size={13} />
        Security &amp; Password
      </Link>
    </nav>
  );
}
