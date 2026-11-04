import OrganizerHeader from '@/components/(organizer)/OrganizerHeader';
import OrganizerProfileTab from '@/components/(organizer)/OrganizerProfileTabs';
import type { ReactNode } from 'react';

export default function OrganizerProfileLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <div className="min-h-screen bg-[#F6F8FF] font-['Plus_Jakarta_Sans',Arial,sans-serif] text-[#061B3A]">
      {/* ORGANIZER HEADER */}
      <OrganizerHeader />

      {/* MAIN CONTENT */}
     <main className="mx-auto w-full max-w-[1280px] px-4 pt-5 pb-8 sm:px-6 lg:px-8">
        {/* ORGANIZER PROFILE TABS */}
        <OrganizerProfileTab />

        {/* HALAMAN YANG AKTIF */}
        <div className="mt-6">{children}</div>
      </main>
    </div>
  );
}
