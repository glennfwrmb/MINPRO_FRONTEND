export default function RegisterPage() {
  return (
    <div className="flex flex-row items-center justify-center w-full h-fit px-4 py-10">
      {/* CONTAINER */}
      <div className="flex flex-col items-start w-130 h-fit">
        {/* CARD CONTAINER */}
        <div className="flex flex-col items-start w-full h-fit gap-y-6.75 px-10 py-8 rounded-2xl bg-white border border-[#E5E7EB]/90 shadow-[0px_2px_12px_0px_#10213B0A]">
          {/* HEADER */}
          <header className="flex flex-col items-start w-full h-fit gap-y-[7.38px]">
            {/* HEADING 1 */}
            <h1 className="flex flex-col items-center w-full h-fit">
              <span className="w-fit h-fit font-sans font-bold text-[28px] text-[#10213B] leading-8 tracking-[-0.7px]">
                Join Jovlen
              </span>
            </h1>
            {/* CONTAINER */}
            <div className="flex flex-col items-center w-full h-fit">
              <p className="w-fit h-fit font-sans font-normal text-sm text-center text-[#4B5565] leading-[22.8px]">
                Create your account to discover events and connect with event
                organizers
              </p>
            </div>
          </header>

          {/* FORM ELEMENTS */}
          <div className="flex flex-col items-start w-full h-fit gap-y-3.75 pb-1">
            {/* ACCOUNT TYPE */}
            <fieldset className="flex flex-col items-start w-full h-fit gap-y-2">
              {/* LABEL */}
              <legend className="flex flex-col items-start w-full h-fit font-sans font-semibold text-sm text-[#10213B] leading-[19.5px]">
                Account Type
              </legend>
            </fieldset>

            {/* RADIOGROUP - ACCOUNT TYPE */}
            <div className="flex flex-row items-center w-full h-fit gap-x-3">
              {/* LABEL - OPTION 1 */}
              <label className="flex flex-row flex-1 items-center justify-center h-fit px-3 py-3 rounded-xl bg-[#FFF4EE]/30 border-2 border-[#E85D2A]">
                {/* CONTAINER */}
                <div className="flex flex-row items-center justify-start w-fit h-fit gap-2">
                  {/* BACKGROUND + BORDER */}
                  <span className="flex flex-row items-center justify-center w-4 h-4 rounded-full bg-white border-2 border-[#E85D2A]">
                    {/* BACKGORUND */}
                    <span className="w-2 h-2 rounded-full bg-[#E85D2A]" />
                  </span>
                  {/* CONTAINER */}
                  <div className="w-fit h-fit">
                    <span className="block font-sans font-semibold text-sm text-[#10213B] leading-[19.5px] tracking-normal">
                      Customer / Attendees
                    </span>
                  </div>
                </div>
              </label>

              {/* LABEL - OPTION 2 */}
              <label className="flex flex-row flex-1 items-center justify-center h-fit px-3 py-3 rounded-xl bg-white border-2 border-[#E5E7EB]">
                {/* CONTAINER */}
                <div className="flex flex-row items-center justify-start w-fit h-fit gap-2">
                  {/* BACKGROUND + BORDER */}
                  <span className="flex flex-row items-center justify-center w-4 h-4 rounded-full bg-white border border-[#D1D5DB]" />
                  {/* CONTAINER */}
                  <div className="w-fit h-fit">
                    <span className="block font-sans font-semibold text-sm text-[#10213B] leading-[19.5px] tracking-normal">
                      Event Organizer (EO)
                    </span>
                  </div>
                </div>
              </label>
            </div>

            {/* FULL NAME */}
            <div className="flex flex-col items-start w-full h-fit gap-y-1.5">
              <label
                htmlFor="fullName"
                className="flex flex-col items-start w-full h-fit"
              >
                <span className="font-sans font-semibold text-sm text-[#10213B] leading-[19.5px] tracking-normal">
                  Full Name
                </span>
              </label>

              {/* INPUT */}
              <input
                type="text"
                id="fullName"
                name="fullName"
                className="w-full h-11 rounded-lg bg-white border border-[#E5E7EB] outline-none"
              />
            </div>

            {/* EMAIL ADDRESS */}
            <div className="flex flex-col items-start w-full h-fit gap-y-1.5">
              <label
                htmlFor="email"
                className="flex flex-col items-start w-full h-fit"
              >
                <span className="font-sans font-semibold text-sm text-[#10213B] leading-[19.5px] tracking-normal">
                  Email Address
                </span>
              </label>

              {/* INPUT */}
              <input
                type="email"
                id="email"
                name="email"
                className="w-full h-11 rounded-lg bg-white border border-[#E5E7EB] outline-none"
              />
            </div>

            {/* USERNAME */}
            <div className="flex flex-col items-start w-full h-fit gap-y-1.5">
              <label
                htmlFor="username"
                className="flex flex-col items-start w-full h-fit"
              >
                <span className="font-sans font-semibold text-sm text-[#10213B] leading-[19.5px] tracking-normal">
                  Username
                </span>
              </label>

              {/* INPUT */}
              <input
                type="text"
                id="username"
                name="username"
                className="w-full h-11 rounded-lg bg-white border border-[#E5E7EB] outline-none"
              />
            </div>

            {/* PASSWORD */}
            <div className="flex flex-col items-start w-full h-fit gap-y-1.5">
              <label
                htmlFor="password"
                className="flex flex-col items-start w-full h-fit"
              >
                <span className="font-sans font-semibold text-sm text-[#10213B] leading-[19.5px] tracking-normal">
                  Password
                </span>
              </label>

              {/* CONTAINER */}
              <div className="relative flex flex-col items-start w-full h-fit">
                {/* INPUT */}
                <input
                  type="password"
                  id="password"
                  name="password"
                  className="w-full h-11 rounded-lg bg-white border border-[#E5E7EB] outline-none"
                />

                {/* BUTTON */}
                <button
                  type="button"
                  className="absolute right-0 top-0 flex flex-row items-center justify-start w-fit h-fit pt-3.5 pb-3.5 pr-3.5 shrink-0 cursor-pointer"
                >
                  {/* SVG - EYE ICON */}
                  <img src="/eye.svg" 
                  alt="Show Password" 
                  className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* CONFIRM PASSWORD */}
            <div className="flex flex-col items-start w-full h-fit gap-y-1.5">
              <label
                htmlFor="confirmPassword"
                className="flex flex-col items-start w-full h-fit"
              >
                <span className="font-sans font-semibold text-sm text-[#10213B] leading-[19.5px] tracking-normal">
                  Confirm Password
                </span>
              </label>

              {/* CONTAINER */}
              <div className="relative flex flex-col items-start w-full h-fit">
                {/* INPUT */}
                <input
                  type="password"
                  id="confirmPassword"
                  name="confirmPassword"
                  className="w-full h-11 rounded-lg bg-white border border-[#E5E7EB] outline-none"
                />

                {/* BUTTON */}
                <button
                  type="button"
                  className="absolute right-0 top-0 flex flex-row items-center justify-start w-fit h-fit pt-3.5 pb-3.5 pr-3.5 shrink-0 cursor-pointer"
                >
                  {/* SVG - EYE ICON */}
                  <img src="/eye.svg" 
                  alt="Show Password" 
                  className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* REFERRAL CODE */}
            <div className="flex flex-col items-start w-full h-fit gap-y-1.5 pt-px">
               <label
                htmlFor="referralCode"
                className="flex flex-row items-end justify-start w-full h-[19.5px] gap-x-1"
              >
                <span className="w-fit h-fit font-sans font-semibold text-sm text-[#10213B] leading-[19.5px] tracking-normal">
                  Referral Code
                </span>
                <span className="w-fit h-fit font-sans font-normal text-xs text-[#6B7280] leading-4.5 tracking-normal">(Optional)</span>
              </label>

              <input
                  type="text"
                  id="referralCode"
                  name="referralCode"
                  className="w-full h-11 rounded-lg bg-white border border-[#E5E7EB] outline-none"
                />
            </div>

            {/* TERM CHECKBOX - LABEL */}
            <div className="flex flex-row items-start w-full h-fit gap-x-2.5 pt-1.25 pb-2.25">
              {/* INPUT MARGIN */}
              <div className="flex flex-col items-start w-4 h-4.5 pt-0.5">
                {/* INPUT - CHECKBOX */}
                <input
                    type="checkbox" 
                    name="agreeTerms"
                    className="w-4 h-4 rounded-[2.5px] bg-white border border-[#767676] "
                />
              </div>
              {/* TEXT */}
              <span className="w-fit h-fit font-sans font-semibold text-sm text-[#E85D2A] leading-[16.3px] tracking-normal pt-px">
                 I confirm that the information provided is accurate.
              </span>
            </div>
         

          {/* PRIMARY SUBMIT BUTTON */}
            <button
                type="submit"
                className="flex flex-row items-center justify-center w-full h-12 pt-[11.75px] pb-[13.25px] rounded-xl bg-[#E85D2A] shadow-[0px_1px_2px_0px_#0000000D] cursor-pointer"
            >
              {/* TEXT */}
              <span className="w-fit h-fit font-sans font-semibold text-[15px] text-white leading-[22.5px] tracking-normal">Create Account</span>
            </button>
         </div>

         {/* CENTERED FOOTER LINE BENEATH BUTTON */}
         <div className="flex flex-row items-center justify-center w-full h-[28.5px] gap-x-1">
          <span className="font-sans font-normal text-[13px] text-[#4B5565] leading-[19.5px] tracking-normal">Already have a Jovlen account?</span>

          {/* LINK - SIGN IN */}
          <a
            href="/login"
            className="font-sans font-semibold text-[13px] text-[#E85D2A] leading-[19.5px] tracking-normal"
          >
            Sign In
          </a>
         </div>
        </div>
      </div>
    </div>
  );
}
