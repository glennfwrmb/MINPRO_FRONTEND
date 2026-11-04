import type { ReactNode } from 'react';
import CustomerHeader from '@/components/(customer)/CustomerHeader';
import CustomerProfileTabs from '@/components/(customer)/CustomerProfileTabs';

export default function ProfileLayout({ children }: { children: ReactNode }) {
  return (
    
    <div className="min-h-screen bg-[#F6F8FF] font-['Plus_Jakarta_Sans',Arial,sans-serif] text-[#061B3A]">
      {/* CUSTOMER HEADER */}
      <CustomerHeader />

      {/* MAIN CONTENT */}
      <main className="mx-auto w-full max-w-7xl px-4 pt-24 pb-8 sm:px-6 lg:px-8">
        {/* PROFILE TABS */}
        <CustomerProfileTabs />

        {/* HALAMAN YANG AKTIF */}
        <div className="mt-6">{children}</div>
      </main>
    </div>
  );
}
