
"use client";

import { useState, type FormEvent } from "react";

export default function SecurityPasswordPage() {
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [error, setError] = useState("");

  const handleChangePassword = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");

    if (!currentPassword || !newPassword || !confirmPassword) {
      setError("Please fill in all password fields.");
      return;
    }

    if (newPassword !== confirmPassword) {
      setError("New password and confirmation do not match.");
      return;
    }

    if (currentPassword === newPassword) {
      setError("New password must be different from current password.");
      return;
    }

    setError("Password change API is not connected yet.");
  };

  return (
    <main className="w-full font-['Plus_Jakarta_Sans']">
      {/* CHANGE PASSWORD CARD */}
      <section className="w-full max-w-[820px] rounded-[12px] border border-[#E9EFFB] bg-white p-[24px] shadow-[0_1px_2px_rgba(0,0,0,0.03)]">

        {/* CARD HEADER */}
        <div className="flex items-center gap-[8px]">
          <div className="flex h-[36px] w-[36px] shrink-0 items-center justify-center rounded-full bg-[#E8F0FF]">
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#FF6B1A"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z" />
              <path d="M12 8v4" />
              <circle cx="12" cy="16" r="0.8" fill="#FF6B1A" />
            </svg>
          </div>

          <div className="flex flex-col">
            <h2 className="text-[20px] font-semibold leading-[28px] text-[#061B3A]">
              Change Password
            </h2>

            <p className="text-[12px] font-normal leading-[18px] text-[#4D5E81]">
              Keep your account secure to protect your profile and event tickets.
            </p>
          </div>
        </div>

        {/* DIVIDER */}
        <div className="my-[16px] h-px w-full bg-[#EFF4FF]" />

        {/* PASSWORD FORM */}
        <form
          onSubmit={handleChangePassword}
          className="flex w-full flex-col gap-[16px]"
        >

          {/* CURRENT PASSWORD */}
          <div className="flex flex-col gap-[4px]">
            <label
              htmlFor="currentPassword"
              className="text-[12px] font-bold leading-[16px] text-[#061B3A]"
            >
              Current Password
            </label>

            <div className="relative">
              <input
                id="currentPassword"
                type={showCurrentPassword ? "text" : "password"}
                value={currentPassword}
                onChange={(e) => setCurrentPassword(e.target.value)}
                placeholder="••••••••••••"
                autoComplete="current-password"
                required
                className="h-[44px] w-full rounded-[8px] border-0 bg-[#EFF4FF] pl-[16px] pr-[48px] text-[14px] text-[#061B3A] outline-none placeholder:text-[#9BA9C4] focus:ring-2 focus:ring-[#FF6B1A]/30"
              />

              <button
                type="button"
                onClick={() => setShowCurrentPassword(!showCurrentPassword)}
                aria-label="Toggle current password visibility"
                className="absolute right-[12px] top-1/2 flex h-[24px] w-[24px] -translate-y-1/2 items-center justify-center text-[#4D5E81]"
              >
                <svg
                  width="19"
                  height="19"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  {showCurrentPassword ? (
                    <>
                      <path d="M3 3l18 18" />
                      <path d="M10.6 5.1A11 11 0 0 1 12 5c6.5 0 10 7 10 7a16 16 0 0 1-3.2 3.9" />
                      <path d="M6.2 6.2C3.5 8.2 2 12 2 12s3.5 7 10 7a10 10 0 0 0 4.3-1" />
                    </>
                  ) : (
                    <>
                      <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z" />
                      <circle cx="12" cy="12" r="3" />
                    </>
                  )}
                </svg>
              </button>
            </div>
          </div>

          {/* NEW PASSWORD */}
          <div className="flex flex-col gap-[4px]">
            <label
              htmlFor="newPassword"
              className="text-[12px] font-bold leading-[16px] text-[#061B3A]"
            >
              New Password
            </label>

            <div className="relative">
              <input
                id="newPassword"
                type={showNewPassword ? "text" : "password"}
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                placeholder="Enter new password"
                autoComplete="new-password"
                required
                className="h-[44px] w-full rounded-[8px] border-0 bg-[#EFF4FF] pl-[16px] pr-[48px] text-[14px] text-[#061B3A] outline-none placeholder:text-[#9BA9C4] focus:ring-2 focus:ring-[#FF6B1A]/30"
              />

              <button
                type="button"
                onClick={() => setShowNewPassword(!showNewPassword)}
                aria-label="Toggle new password visibility"
                className="absolute right-[12px] top-1/2 flex h-[24px] w-[24px] -translate-y-1/2 items-center justify-center text-[#4D5E81]"
              >
                <svg
                  width="19"
                  height="19"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  {showNewPassword ? (
                    <>
                      <path d="M3 3l18 18" />
                      <path d="M10.6 5.1A11 11 0 0 1 12 5c6.5 0 10 7 10 7a16 16 0 0 1-3.2 3.9" />
                      <path d="M6.2 6.2C3.5 8.2 2 12 2 12s3.5 7 10 7a10 10 0 0 0 4.3-1" />
                    </>
                  ) : (
                    <>
                      <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z" />
                      <circle cx="12" cy="12" r="3" />
                    </>
                  )}
                </svg>
              </button>
            </div>
          </div>

          {/* CONFIRM NEW PASSWORD */}
          <div className="flex flex-col gap-[4px]">
            <label
              htmlFor="confirmPassword"
              className="text-[12px] font-bold leading-[16px] text-[#061B3A]"
            >
              Confirm New Password
            </label>

            <div className="relative">
              <input
                id="confirmPassword"
                type={showConfirmPassword ? "text" : "password"}
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Re-enter new password"
                autoComplete="new-password"
                required
                className="h-[44px] w-full rounded-[8px] border-0 bg-[#EFF4FF] pl-[16px] pr-[48px] text-[14px] text-[#061B3A] outline-none placeholder:text-[#9BA9C4] focus:ring-2 focus:ring-[#FF6B1A]/30"
              />

              <button
                type="button"
                onClick={() =>
                  setShowConfirmPassword(!showConfirmPassword)
                }
                aria-label="Toggle confirm password visibility"
                className="absolute right-[12px] top-1/2 flex h-[24px] w-[24px] -translate-y-1/2 items-center justify-center text-[#4D5E81]"
              >
                <svg
                  width="19"
                  height="19"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  {showConfirmPassword ? (
                    <>
                      <path d="M3 3l18 18" />
                      <path d="M10.6 5.1A11 11 0 0 1 12 5c6.5 0 10 7 10 7a16 16 0 0 0 4.3-1" />
                      <path d="M6.2 6.2C3.5 8.2 2 12 2 12s3.5 7 10 7a10 10 0 0 0 4.3-1" />
                    </>
                  ) : (
                    <>
                      <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z" />
                      <circle cx="12" cy="12" r="3" />
                    </>
                  )}
                </svg>
              </button>
            </div>
          </div>

          {/* SUBMIT BUTTON */}
          <div className="flex justify-end pt-[6px]">
            <button
              type="submit"
              className="inline-flex h-[40px] items-center justify-center gap-[8px] rounded-full bg-[#FF6B1A] px-[32px] text-[14px] font-semibold leading-[20px] tracking-[0.14px] text-white shadow-[0_1px_2px_rgba(0,0,0,0.05)] hover:opacity-90"
            >
              <svg
                width="15"
                height="15"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M3 11a9 9 0 1 1 2.5 6.2" />
                <path d="M3 4v7h7" />
                <path d="M12 7v5l3 2" />
              </svg>

              Change Password
            </button>
          </div>

          {/* VALIDATION ERROR */}
          {error && (
            <p role="alert" className="text-[12px] text-red-600">
              {error}
            </p>
          )}

          {/* FORGOT PASSWORD NOTICE */}
          <div className="flex w-full items-start gap-[8px] rounded-[8px] bg-[#F3F6FD] px-[16px] py-[16px]">

            <div className="shrink-0 pt-[1px]">
              <svg
                width="17"
                height="17"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#FF6B1A"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <circle cx="12" cy="12" r="9" />
                <path d="M9.5 9a2.5 2.5 0 1 1 4.3 1.7c-1.1.9-1.8 1.4-1.8 2.8" />
                <circle cx="12" cy="17" r="0.8" fill="#FF6B1A" />
              </svg>
            </div>

            <div className="flex min-w-0 flex-col">
              <p className="text-[12px] font-bold leading-[16px] text-[#061B3A]">
                Forgot your password?
              </p>

              <div className="flex flex-wrap items-baseline gap-x-[3px]">
                <span className="text-[12px] font-normal leading-[18px] text-[#4D5E81]">
                  Enter your registered email address to receive a password reset link.
                </span>

                <a
                  href="/forgot-password"
                  className="text-[12px] font-semibold leading-[18px] text-[#FF6B1A] hover:underline"
                >
                  Forgot Password →
                </a>
              </div>
            </div>
          </div>

        </form>
      </section>
    </main>
  );
}
