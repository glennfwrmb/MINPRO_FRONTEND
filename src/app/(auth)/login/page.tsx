
export default function Login() {
  return (
    // LOGIN MAIN CONTENT CARD
    <div className="flex flex-row items-center justify-center w-full min-h-screen px-6 py-6 bg-[#F8FAFC]">
      {/* BACKGROUND + BORDER */}
      <div className="relative flex flex-col items-start w-100 h-fit gap-y-8 px-5 py-6 rounded-2xl bg-white border border-[#E2E8F0]/90">
        {/* OVERLAY + SHADOW */}
        <div className="absolute inset-0 rounded-2xl bg-white/[0.002] shadow-[0px_4px_24px_-4px_#0F172A0F] pointer-events-none" />

        {/* CARD HEADER */}
        <header className="relative flex flex-col items-start w-full h-fit gap-y-1.75">
          {/* HEADING 1 */}
          <h1 className="flex flex-col items-start w-full h-fit">
            <span className="w-full h-fit font-inter font-bold text-[26px] leading-8 tracking-[-0.65px] text-[#172554]">
              Welcome Back
            </span>
          </h1>

          {/* CONTAINER */}
          <div className="flex flex-col items-start w-full h-fit pb-[0.75px]">
            <p className="w-full h-fit font-inter font-normal text-sm leading-[22.8px] tracking-normal text-[#64748B]">
              Sign in to your Jovlen account to continue.
            </p>
          </div>
        </header>

        {/* FORM */}
        <form className="relative flex flex-col items-start w-full h-fit gap-y-5">
          {/* EMAIL FIELD */}
          <div className="flex flex-col items-start w-full h-fit">
            {/* LABEL */}
            <label 
              htmlFor="email" 
              className="flex flex-col w-full h-fit">
              <span className="font-inter font-semibold text-sm text-[#172554] leading-5 tracking-normal">
                Email
              </span>
            </label>

            {/* CONTAINER */}
            <div className="relative flex flex-col items-start w-full h-fit py-2">
              {/* INPUT */}
              <input
                type="email"
                id="email"
                name="email"
                placeholder="Enter your email"
                className="flex flex-row items-start justify-center w-full h-fit pl-3.5 pr-3.5 pt-[12.5px] pb-[12.5px] rounded-lg bg-white border border-[#CBD5E1] outline-none"
              />
            </div>
          </div>

          {/* PASSWORD FIELD */}
          <div className="flex flex-col items-start w-full h-fit">
            {/* LABEL */}
            <label htmlFor="password" className="flex flex-col w-full h-fit">
              <span className="font-inter font-semibold text-sm text-[#172554] leading-5 tracking-normal">
                Password
              </span>
            </label>

            {/* CONTAINER */}
            <div className="relative flex flex-col items-start w-full h-fit py-2">
              {/* INPUT */}
              <input
                type="password"
                id="password"
                name="password"
                placeholder="Enter your password"
                autoComplete="current-password"
                className="flex flex-row items-start justify-center w-full h-fit pl-3.5 pr-11 pt-[12.5px] pb-[12.5px] rounded-lg bg-white border border-[#CBD5E1] outline-none"
              />

              {/* BUTTON */}
              <button
                type="button"
                className="absolute right-0 top-3 flex flex-row items-center justify-start w-fit h-fit pt-3.5 pb-3.5 pr-3.5 shrink-0 cursor-pointer"
              >
                {/* SVG - EYE ICON */}
                <img
                  src="/eye.svg"
                  alt="Show Password"
                  className="w-4 h-4"
                />
              </button>
            </div>

            {/* FORGOT PASSWORD LINK */}
            <div className="flex flex-row items-center justify-end w-full h-fit">
              <a
                href="/forgot-password"
                className="font-inter font-normal text-sm text-[#E85D2A] leading-5 tracking-normal"
              >
                Forgot Password?
              </a>
            </div>
          </div>

          {/* SIGN IN - BUTTON */}
          <button
            type="submit"
            className="flex flex-row items-center justify-center w-full h-11 pt-[11.5px] pb-[12.5px] rounded-xl bg-[#E85D2A] shadow-[0px_1px_2px_0px_#0000000D] cursor-pointer"
          >
            {/* TEXT */}
            <span className="w-fit h-fit font-inter font-semibold text-sm text-white leading-5 tracking-normal">
              Sign In
            </span>
          </button>

          {/* CREATE ACCOUNT LINK */}
          <div className="flex flex-row items-center justify-center w-full h-fit gap-1 pt-[6.5px] pb-px">
            {/* TEXT */}
            <span className="font-inter font-normal text-sm text-[#475569] leading-5 tracking-normal">
              Don't have a Jovlen account?
            </span>

            {/* LINK - CREATE ACCOUNT */}
            <a
              href="/register"
              className="font-inter font-medium text-sm text-[#E85D2A] leading-5 tracking-normal"
            >
              Create Account
            </a>
          </div>
        </form>
      </div>
    </div>
  );
}
