import OrganizerNavbar from "../../organizer-preview/OrganizerNavbar";
import type { ReactNode } from "react";


export default function OrganizerLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <>
      <OrganizerNavbar />
      {children}
    </>
  );
}