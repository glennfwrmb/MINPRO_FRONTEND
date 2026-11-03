export default function ResetPassword() {
  return (
    // RESET PASSWORD MAIN CONTENT CARD
    <div className="flex flex-row items-center justify-center w-full min-h-screen px-6 py-6">
      {/* BACKGROUND + BORDER */}
      <div className="relative flex flex-col items-start w-115 h-fit gap-y-8 px-10 py-10 rounded-2xl bg-white border border-[#E85D2A]/80">
        {/* OVERLAY + SHADOW */}
        <div className="absolute top-0 left-0 w-115 h-fit rounded-2xl bg-white/[0.002] shadow-[0px_4px_24px_-4px_#0F172A0F] pointer-events-none" />
        {/* CARD HEADER */}
        <header className="relative flex flex-col items-start w-full h-fit gap-y-1.75">
          {/* HEADING 1 */}
          <h1 className="flex flex-col items-start w-full h-fit">
            <span className="w-full h-fit font-inter font-bold text-[26px] leading-8 tracking-[-0.65px] text-[#172554]">
              Reset Your Password
            </span>
          </h1>

          {/* CONTAINER */}
          <div className="flex flex-col items-start w-full h-fit pb-[0.75px]">
            <p className="w-full h-fit font-inter font-normal text-sm leading-[22.8px] tracking-normal text-[#64748B]">
              Enter your new password below.
            </p>
          </div>
        </header>

        {/* FORM */}
        <form className="flex flex-col items-start w-full h-fit gap-y-5">
          {/* NEW PASSWORD FIELD */}
          <div className="flex flex-col items-start w-full h-fit">
            {/* LABEL */}
            <label htmlFor="newPassword" className="flex flex-col w-full h-fit">
              <span className="font-inter font-semibold text-sm text-[#172554] leading-5 tracking-normal">
                New Password
              </span>
            </label>

            {/* CONTAINER */}
            <div className="relative flex flex-col items-start w-full h-fit py-2">
              {/* INPUT */}
              <input
                type="password"
                id="newPassword"
                name="newPassword"
                placeholder="Enter your new password"
                className="flex flex-row items-start justify-center w-full h-fit pl-3.5 pr-11 pt-[12.5px] pb-[12.5px] rounded-lg bg-white border border-[#CBD5E1] outline-none"
              />

              {/* BUTTON */}
              <button
                type="button"
                className="absolute right-0 top-3 flex flex-row items-center justify-start w-fit h-fit pt-3.5 pb-3.5 pr-3.5 shrink-0 cursor-pointer"
              >
                {/* SVG - EYE ICON */}
                <img src="/eye.svg" alt="Show Password" className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* CONFIRM NEW PASSWORD FIELD */}
          <div className="flex flex-col items-start w-full h-fit">
            {/* LABEL */}
            <label
              htmlFor="confirmPassword"
              className="flex flex-col w-full h-fit"
            >
              <span className="font-inter font-semibold text-sm text-[#172554] leading-5 tracking-normal">
                Confirm Your New Password
              </span>
            </label>

            {/* CONTAINER */}
            <div className="relative flex flex-col items-start w-full h-fit py-2">
              {/* INPUT */}
              <input
                type="password"
                id="confirmPassword"
                name="confirmPassword"
                placeholder="Confirm your new password"
                className="flex flex-row items-start justify-center w-full h-fit pl-3.5 pr-11 pt-[12.5px] pb-[12.5px] rounded-lg bg-white border border-[#CBD5E1] outline-none"
              />

              {/* BUTTON */}
              <button
                type="button"
                className="absolute right-0 top-3 flex flex-row items-center justify-start w-fit h-fit pt-3.5 pb-3.5 pr-3.5 shrink-0 cursor-pointer"
              >
                {/* SVG - EYE ICON */}
                <img src="/eye.svg" alt="Show Password" className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* RESET PASSWORD - BUTTON */}
          <button
            type="submit"
            className="flex flex-row items-center justify-center w-full h-11 pt-[11.5px] pb-[12.5px] rounded-xl bg-[#E85D2A] shadow-[0px_1px_2px_0px_#0000000D] cursor-pointer"
          >
            {/* TEXT */}
            <span className="w-fit h-fit font-inter font-semibold text-sm text-white leading-5 tracking-normal">
              Reset Password
            </span>
          </button>

          {/* BACK TO SIGN IN LINK */}
          <div className="flex flex-col items-center justify-start w-full h-fit gap-0 pt-[6.5px] pb-px">
            {/* LINK - BACK TO SIGN IN */}
            <a
              href="/login"
              className="font-inter font-medium text-sm text-[#475569] leading-5 tracking-normal"
            >
              ← Back to Sign In
            </a>
          </div>
        </form>
      </div>
    </div>
  );
}
