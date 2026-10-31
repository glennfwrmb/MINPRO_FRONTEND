'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard,
  CalendarDays,
  CreditCard,
  UsersRound,
  UserRound,
  Ticket,
  LockKeyhole,
} from 'lucide-react';

const menu = [
  {
    label: 'Dashboard',
    href: '/organizer-preview/dashboard',
    icon: LayoutDashboard,
  },
  {
    label: 'My Events',
    href: '/organizer-preview/events',
    icon: CalendarDays,
  },
  {
    label: 'Transactions',
    href: '/organizer-preview/transactions',
    icon: CreditCard,
  },
  {
    label: 'Attendees',
    href: '/organizer-preview/attendees',
    icon: UsersRound,
  },
  {
    label: 'Profile',
    href: '/organizer/profile',
    icon: UserRound,
  },
  {
    label: 'Security & Password',
    href: '/organizer/profile/security',
    icon: LockKeyhole,
  },
];

export default function OrganizerSidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-full shrink-0 border-b border-[#E7ECF7] bg-white md:min-h-[calc(100vh-76px)] md:w-[250px] md:border-b-0 md:border-r">
      <div className="px-4 py-5 md:py-7">
        <p className="mb-3 px-3 text-[11px] font-bold tracking-[0.7px] text-[#90A1C2]">
          ORGANIZER
        </p>

        <nav
          aria-label="Organizer navigation"
          className="flex gap-1 overflow-x-auto md:flex-col md:overflow-visible"
        >
          {menu.map(({ label, href, icon: Icon }) => {
            // Menentukan menu yang sedang aktif berdasarkan URL
            const active =
              pathname === href ||
              (href === '/organizer/dashboard' &&
                pathname === '/organizer-preview/dashboard') ||
              (href === '/organizer/events' &&
                pathname.startsWith('/organizer/events/'));
            return (
              <Link
                key={href}
                href={href}
                aria-current={active ? 'page' : undefined}
                className={`relative flex shrink-0 items-center gap-3 rounded-xl px-3 py-3 text-[13px] font-semibold transition-colors ${
                  active
                    ? 'bg-[#FFF2EC] text-[#FE650E] md:before:absolute md:before:-left-1 md:before:top-3 md:before:h-5 md:before:w-1 md:before:rounded-full md:before:bg-[#FE650E]'
                    : 'text-[#52688C] hover:bg-[#F6F8FF] hover:text-[#FE650E]'
                }`}
              >
                <Icon size={17} />
                {label}
              </Link>
            );
          })}
        </nav>
      </div>
    </aside>
  );
}
