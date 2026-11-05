
"use client";

import { Suspense, type ReactNode } from "react";

import withAuthGuard from "@/hoc/withAuthGuard";
import OrganizerNavbar from "./OrganizerNavbar";
import OrganizerSidebar from "./OrganizerSidebar";

function OrganizerLayoutContent({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <div className="min-h-screen bg-[#F5F7FF] font-['Plus_Jakarta_Sans',Arial,sans-serif] text-[#061B3A]">
      <OrganizerNavbar />

      <div className="flex flex-col md:flex-row">
        <Suspense fallback={null}>
          <OrganizerSidebar />
        </Suspense>

        <main className="min-w-0 flex-1 px-4 py-7 sm:px-6 lg:px-10">
          {children}
        </main>
      </div>
    </div>
  );
}

const ProtectedOrganizerLayout = withAuthGuard(
  OrganizerLayoutContent,
  ["EO"],
);

export default function OrganizerLayout({
  children,
}: {
  children: ReactNode;
}) {
  return <ProtectedOrganizerLayout>{children}</ProtectedOrganizerLayout>;
}
