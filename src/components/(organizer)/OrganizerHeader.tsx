
import Link from 'next/link';

export default function OrganizerHeader() {
  return (
    // HEADER
    <header className="fixed top-0 left-0 z-40 flex flex-col items-start w-full h-fit bg-white/90 backdrop-blur-xl shadow-[0px_1px_8px_0px_#061B3A0A]">
      {/* CONTAINER */}
      <div className="flex flex-row items-center justify-between w-full h-16 px-8">
        {/* JOVLEN LOGO */}
        <Link href="/" className="w-10 h-9">
          <img
            src="/jovlen-sporty.svg"
            alt="Jövlen"
            className="w-10 h-9 shrink-0"
          />
        </Link>

        {/* ACCOUNT CONTROL */}
        <div className="flex flex-row items-center justify-start w-fit h-10 gap-x-2 pl-4 pr-3 rounded-full bg-[#EFF4FF]">
          {/* AVATAR */}
          <div className="flex flex-row items-center justify-center w-8 h-8 rounded-full bg-[#FF6B1A]">
            <img
              src="/user.svg"
              alt=""
              className="w-3 h-3 shrink-0"
            />
          </div>

          {/* ACCOUNT INFORMATION */}
          <div className="flex flex-row items-center gap-x-2">
            <span className="font-sans font-bold text-xs text-[#061B3A]">
              Organization Name
            </span>

            <span className="px-2 py-0.5 rounded-full bg-[#061B3A] font-sans font-bold text-[10px] text-white">
              EVENT ORGANIZER
            </span>
          </div>

          {/* CHEVRON DOWN */}
          <img
            src="/chevron-down.svg"
            alt=""
            className="w-2.25 h-[5.55px] shrink-0"
          />
        </div>
      </div>
    </header>
  );
}
