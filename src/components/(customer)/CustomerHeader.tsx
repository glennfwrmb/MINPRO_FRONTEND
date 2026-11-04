import Link from 'next/link';

export default function CustomerHeader() {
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

        {/* BACKGROUND - ACCOUNT CONTROL */}
        <div className="flex flex-row items-center justify-start w-fit h-10 gap-x-2 pl-4 pr-1 rounded-full bg-[#EFF4FF]">
          {/* BACKGROUND - ACCOUNT CONTENT */}
          <div className="flex flex-row items-center justify-start w-fit h-8 gap-x-2">
            {/* CONTAINER - AVATAR */}
            <div className="flex flex-row items-center justify-center w-8 h-8 rounded-full bg-[#A43E00]">
              {/* CONTAINER - ICON */}
              <div className="flex flex-col items-start justify-start w-3 h-3">
                {/* ICON - USER */}
                <img src="/user.svg" alt="" className="w-3 h-3 shrink-0" />
              </div>
            </div>

            {/* CONTAINER - ACCOUNT INFORMATION */}
            <div className="flex flex-col items-start justify-start w-fit h-fit">
              {/* CONTAINER - USER NAME AND ROLE */}
              <div className="flex flex-row items-center justify-start w-fit h-4.5 gap-x-1">
                {/* CONTAINER - USER NAME */}
                <div className="flex flex-col items-start justify-start w-fit h-4">
                  {/* TEXT - USER NAME */}
                  <span className="font-sans font-bold text-xs leading-4 tracking-[0.24px] text-[#061B3A]">
                    Alex Pratama
                  </span>
                </div>

                {/* BACKGROUND - CUSTOMER BADGE */}
                <div className="flex flex-col items-start justify-start w-fit h-4.5 px-1.5 py-0.5 rounded-full bg-[#061B3A]">
                  {/* TEXT - CUSTOMER */}
                  <span className="font-sans font-bold text-[10px] leading-3.5 tracking-[0.5px] text-white">
                    CUSTOMER
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* CONTAINER - CHEVRON DOWN */}
          <div className="flex flex-col items-start justify-start w-2.25 h-[5.55px]">
            {/* ICON - CHEVRON DOWN */}
            <img
              src="/chevron-down.svg"
              alt=""
              className="w-2.25 h-[5.55px] scale-[2] shrink-0"
            />
          </div>
        </div>
      </div>
    </header>
  );
}
