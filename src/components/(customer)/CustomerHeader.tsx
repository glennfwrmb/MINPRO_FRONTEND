
'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ChevronDown, LogOut, ShieldCheck, UserRound } from 'lucide-react';
import { toast } from 'react-toastify';
import { useAuthStore } from '@/store/useAuthStore';

export default function CustomerHeader() {
  const router = useRouter();

  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const username = useAuthStore((state) => state.username);
  const role = useAuthStore((state) => state.role);
  const isChecked = useAuthStore((state) => state.isChecked);

  const handleLogout = () => {
    setIsDropdownOpen(false);

    // Logout backend belum dihubungkan.
    // Cookie httpOnly harus dibersihkan melalui endpoint backend.
    toast.info('Logout belum terhubung ke backend.');
  };

  return (
    // HEADER
    <header className="fixed top-0 left-0 z-40 flex flex-col items-start w-full h-fit bg-white/90 backdrop-blur-xl shadow-[0px_1px_8px_0px_#061B3A0A]">
      {/* CONTAINER */}
      <div className="flex flex-row items-center justify-between w-full h-16 px-8">

        {/* LINK → IMG - JOVLEN LOGO */}
        <Link href="/" className="w-10 h-9">
          <img
            src="/jovlen-sporty.svg"
            alt="Jövlen"
            className="w-10 h-9 shrink-0"
          />
        </Link>

        {/* ACCOUNT CONTROL */}
        {isChecked && role === 'CUSTOMER' && (
          <div className="relative">

            {/* ACCOUNT BUTTON */}
            <button
              type="button"
              onClick={() => setIsDropdownOpen((prev) => !prev)}
              aria-expanded={isDropdownOpen}
              aria-haspopup="menu"
              className="flex flex-row items-center justify-start w-fit h-10 gap-x-2 pl-4 pr-3 rounded-full bg-[#EFF4FF] cursor-pointer"
            >
              {/* ACCOUNT CONTENT */}
              <div className="flex flex-row items-center justify-start w-fit h-8 gap-x-2">

                {/* AVATAR */}
                <div className="flex flex-row items-center justify-center w-8 h-8 rounded-full bg-[#A43E00]">
                  <img
                    src="/user.svg"
                    alt=""
                    className="w-3 h-3 shrink-0"
                  />
                </div>

                {/* USERNAME AND ROLE */}
                <div className="flex flex-row items-center justify-start w-fit h-4.5 gap-x-1">

                  {/* USERNAME */}
                  <span className="font-sans font-bold text-xs leading-4 tracking-[0.24px] text-[#061B3A]">
                    {username}
                  </span>

                  {/* CUSTOMER BADGE */}
                  <div className="flex flex-col items-start justify-start w-fit h-4.5 px-1.5 py-0.5 rounded-full bg-[#061B3A]">
                    <span className="font-sans font-bold text-[10px] leading-3.5 tracking-[0.5px] text-white">
                      {role}
                    </span>
                  </div>

                </div>
              </div>

              {/* CHEVRON DOWN */}
              <ChevronDown
                size={14}
                className={`text-[#061B3A] transition-transform duration-200 ${
                  isDropdownOpen ? 'rotate-180' : ''
                }`}
              />
            </button>

            {/* DROPDOWN MENU */}
            {isDropdownOpen && (
              <>
                {/* CLICK OUTSIDE */}
                <button
                  type="button"
                  aria-label="Close account menu"
                  onClick={() => setIsDropdownOpen(false)}
                  className="fixed inset-0 z-40 cursor-default"
                />

                {/* DROPDOWN CONTAINER */}
                <div
                  role="menu"
                  className="absolute right-0 top-12 z-50 w-60 rounded-xl border border-[#EFF4FF] bg-white p-2 shadow-[0px_8px_24px_0px_#061B3A1A]"
                >

                  {/* MY PROFILE */}
                  <Link
                    href="/profile"
                    role="menuitem"
                    onClick={() => setIsDropdownOpen(false)}
                    className="flex items-center gap-x-3 rounded-lg px-3 py-3 text-sm font-semibold text-[#061B3A] transition-colors hover:bg-[#EFF4FF]"
                  >
                    <UserRound
                      size={18}
                      className="text-[#52688C]"
                    />
                    My Profile
                  </Link>

                  {/* SECURITY & PASSWORD */}
                  <Link
                    href="/profile/SecurityPassword"
                    role="menuitem"
                    onClick={() => setIsDropdownOpen(false)}
                    className="flex items-center gap-x-3 rounded-lg px-3 py-3 text-sm font-semibold text-[#061B3A] transition-colors hover:bg-[#EFF4FF]"
                  >
                    <ShieldCheck
                      size={18}
                      className="text-[#52688C]"
                    />
                    Security & Password
                  </Link>

                  {/* DIVIDER */}
                  <div className="my-2 h-px w-full bg-[#EFF4FF]" />

                  {/* LOGOUT */}
                  <button
                    type="button"
                    role="menuitem"
                    onClick={handleLogout}
                    className="flex w-full items-center gap-x-3 rounded-lg px-3 py-3 text-left text-sm font-semibold text-[#DC2626] transition-colors hover:bg-[#FEF2F2] cursor-pointer"
                  >
                    <LogOut size={18} />
                    Logout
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
