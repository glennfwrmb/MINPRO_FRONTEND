
'use client';

import {
  Copy,
  LockKeyhole,
} from 'lucide-react';

type AccountInformationProps = {
  username: string;
  setUsername: (value: string) => void;

  email: string;
  setEmail: (value: string) => void;

  referralCode: string;
};

export default function AccountInformation({
  username,
  setUsername,
  email,
  setEmail,
  referralCode,
}: AccountInformationProps) {
  const inputClass =
    'h-9 w-full rounded-md border border-transparent bg-[#EEF3FF] px-3 text-xs text-[#24334F] outline-none transition focus:border-[#FF650F] focus:ring-2 focus:ring-[#FF650F]/10';

  const labelClass =
    'mb-1 block text-[11px] font-semibold text-[#172B4D]';

  async function handleCopyReferralCode() {
    try {
      await navigator.clipboard.writeText(referralCode);
    } catch {
      window.prompt('Copy referral code:', referralCode);
    }
  }

  return (
    <section className="border-b border-[#E7ECF7] py-5">
      {/* Account Information Header */}
      <h3 className="mb-4 text-sm font-semibold">
        Account Information
      </h3>

      <div className="space-y-3">
        {/* Username */}
        <label className="block">
          <span className={labelClass}>
            Username <span className="text-[#FF650F]">*</span>
          </span>

          <input
            type="text"
            className={inputClass}
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
          />
        </label>

        {/* Email Address & Role */}
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {/* Email Address */}
          <label>
            <span className={labelClass}>
              Email Address{' '}
              <span className="text-[#FF650F]">*</span>
            </span>

            <input
              type="email"
              className={inputClass}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </label>

          {/* Role - Read Only */}
          <div>
            <span className={labelClass}>Role</span>

            <div className="flex h-9 items-center justify-between rounded-md border border-[#E1E7F0] bg-[#F1F4F9] px-3">
              <span className="flex items-center gap-2 text-[10px] font-semibold text-[#40516D]">
                <span className="h-2 w-2 rounded-full bg-[#FF650F]" />
                CUSTOMER
              </span>

              <span className="text-[9px] text-[#8A9BB5]">
                READ-ONLY
              </span>
            </div>
          </div>
        </div>

        {/* Referral Code */}
        <div>
          <div className="mb-1 flex items-center justify-between">
            <span className={labelClass}>
              Referral Code
            </span>

            <span className="text-[10px] text-[#8A9BB5]">
              Permanent code
            </span>
          </div>

          <div className="flex gap-2">
            {/* Referral Code Display */}
            <div className="flex h-9 min-w-0 flex-1 items-center justify-between rounded-md border border-[#E1E7F0] bg-[#F1F4F9] px-3">
              <span className="truncate text-[10px] font-bold tracking-wider text-[#40516D]">
                {referralCode}
              </span>

              <LockKeyhole
                size={12}
                className="shrink-0 text-[#8A9BB5]"
              />
            </div>

            {/* Copy Button */}
            <button
              type="button"
              onClick={handleCopyReferralCode}
              className="flex h-9 items-center gap-1.5 rounded-md border border-[#E1E7F0] bg-[#F8FAFF] px-3 text-[11px] font-semibold text-[#40516D] hover:bg-[#EEF3FF]"
            >
              <Copy size={12} />
              Copy
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
