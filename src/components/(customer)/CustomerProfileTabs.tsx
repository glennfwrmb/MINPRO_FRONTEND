'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function CustomerProfileTabs() {
  const pathname = usePathname();

  return (
    /* BACKGROUND + BORDER + SHADOW */
    <div className="flex flex-col items-start w-full h-14 rounded-xl bg-white border border-[#EFF4FF] shadow-[0px_4px_16px_-2px_#061B3A0A,0px_1px_3px_0px_#061B3A05]">
      {/* NAV - PROFILE TABS */}
      <nav className="flex flex-row items-center justify-start w-full h-fit gap-x-10 px-6 py-0 overflow-hidden">

        {/* PROFILE TAB */}
        <Link
          href="/profile"
          className={`flex flex-row items-center h-fit py-4 border-b-2 ${
            pathname === '/profile'
              ? 'border-[#FF6B1A]'
              : 'border-transparent'
          }`}
        >
          <span
            className={`font-sans text-sm leading-5 tracking-[0.14px] ${
              pathname === '/profile'
                ? 'font-bold text-[#FF6B1A]'
                : 'font-normal text-[#52688C]'
            }`}
          >
            Profile
          </span>
        </Link>

        {/* REFERRALS & POINTS TAB */}
        <Link
          href="/profile/referrals"
          className={`flex flex-row items-center h-fit py-4 border-b-2 ${
            pathname === '/profile/referrals'
              ? 'border-[#FF6B1A]'
              : 'border-transparent'
          }`}
        >
          <span
            className={`font-sans text-sm leading-5 tracking-[0.14px] ${
              pathname === '/profile/referrals'
                ? 'font-bold text-[#FF6B1A]'
                : 'font-normal text-[#52688C]'
            }`}
          >
            Referrals &amp; Points
          </span>
        </Link>

        {/* COUPONS & REWARDS TAB */}
        <Link
          href="/profile/coupons"
          className={`flex flex-row items-center h-fit py-4 border-b-2 ${
            pathname === '/profile/coupons'
              ? 'border-[#FF6B1A]'
              : 'border-transparent'
          }`}
        >
          <span
            className={`font-sans text-sm leading-5 tracking-[0.14px] ${
              pathname === '/profile/coupons'
                ? 'font-bold text-[#FF6B1A]'
                : 'font-normal text-[#52688C]'
            }`}
          >
            Coupons &amp; Rewards
          </span>
        </Link>

        {/* SECURITY & PASSWORD TAB */}
        <Link
          href="/profile/SecurityPassword"
          className={`flex flex-row items-center h-fit py-4 border-b-2 ${
            pathname === '/profile/SecurityPassword'
              ? 'border-[#FF6B1A]'
              : 'border-transparent'
          }`}
        >
          <span
            className={`font-sans text-sm leading-5 tracking-[0.14px] ${
              pathname === '/profile/SecurityPassword'
                ? 'font-bold text-[#FF6B1A]'
                : 'font-normal text-[#52688C]'
            }`}
          >
            Security &amp; Password
          </span>
        </Link>

      </nav>
    </div>
  );
}