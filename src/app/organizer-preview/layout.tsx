import { Suspense, type ReactNode } from "react";

import OrganizerNavbar from "./OrganizerNavbar";
import OrganizerSidebar from "./OrganizerSidebar";

export default function OrganizerLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <div className="min-h-screen bg-[#F5F7FF] font-['Plus_Jakarta_Sans',Arial,sans-serif] text-[#061B3A]">

      {/* NAVBAR: digunakan bersama semua halaman EO */}
      <OrganizerNavbar />

      <div className="flex flex-col md:flex-row">

        {/* SIDEBAR: digunakan bersama semua halaman EO */}
        <Suspense fallback={null}>
          <OrganizerSidebar />
        </Suspense>

        {/* KONTEN: berubah sesuai halaman yang dibuka */}
        <main className="min-w-0 flex-1 px-4 py-7 sm:px-6 lg:px-10">
          {children}
        </main>

      </div>
    </div>
  );
}
