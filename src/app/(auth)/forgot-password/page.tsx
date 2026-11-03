
export default function ForgotPassword() {
  return (
    // FORGOT PASSWORD MAIN CONTENT CARD
    <div className="flex flex-row items-center justify-center w-full min-h-screen px-6 py-6 bg-[#F8FAFC]">
      {/* BACKGROUND + BORDER */}
      <div className="relative flex flex-col items-start w-100 h-fit gap-y-8 px-8 py-9 rounded-2xl bg-white border border-[#E2E8F0]/90">
        {/* OVERLAY + SHADOW */}
        <div className="absolute inset-0 rounded-2xl bg-white/[0.002] shadow-[0px_4px_24px_-4px_#0F172A0F] pointer-events-none" />

        {/* CARD HEADER */}
        <header className="relative flex flex-col items-center w-full h-fit gap-y-2">
          {/* HEADING 1 */}
          <h1 className="flex flex-col items-center w-full h-fit">
            <span className="w-full h-fit font-inter font-bold text-[22px] leading-8 tracking-[-0.65px] text-[#172554] text-center">
              Forgot Password?
            </span>
          </h1>

          {/* CONTAINER */}
          <div className="flex flex-col items-center w-full h-fit">
            <p className="w-full h-fit font-inter font-normal text-sm leading-[22.8px] tracking-normal text-[#64748B] text-center">
              Enter your email address and we'll send you a link to reset your password.
            </p>
          </div>
        </header>

        {/* FORM */}
        <form className="flex flex-col items-start w-full h-fit gap-y-5">
          {/* EMAIL FIELD */}
          <div className="flex flex-col items-start w-full h-fit">
            {/* LABEL */}
            <label
              htmlFor="email"
              className="flex flex-col w-full h-fit"
            >
              <span className="font-inter font-semibold text-sm text-[#172554] leading-5 tracking-normal">
                Email Address
              </span>
            </label>

            {/* CONTAINER */}
            <div className="flex flex-col items-start w-full h-fit py-2">
              {/* INPUT */}
              <input
                type="email"
                id="email"
                name="email"
                placeholder="Enter your registered email address"
                className="flex flex-row items-start justify-center w-full h-fit pl-3.5 pr-3.5 pt-[12.5px] pb-[12.5px] rounded-lg bg-white border border-[#CBD5E1] outline-none"
              />
            </div>
          </div>

          {/* SEND RESET LINK - BUTTON */}
          <button
            type="submit"
            className="flex flex-row items-center justify-center w-full h-11 pt-[11.5px] pb-[12.5px] rounded-xl bg-[#E85D2A] shadow-[0px_1px_2px_0px_#0000000D] cursor-pointer"
          >
            {/* TEXT */}
            <span className="w-fit h-fit font-inter font-semibold text-sm text-white leading-5 tracking-normal">
              Send Reset Link
            </span>
          </button>

          {/* BACK TO SIGN IN LINK */}
          <div className="flex flex-row items-center justify-center w-full h-fit pt-[6.5px] pb-px">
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
