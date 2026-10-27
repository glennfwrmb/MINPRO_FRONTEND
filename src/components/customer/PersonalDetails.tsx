
'use client';

import {
  Phone,
  CalendarDays,
  ContactRound,
} from 'lucide-react';

type PersonalDetailsProps = {
  fullName: string;
  setFullName: (value: string) => void;

  phoneNumber: string;
  setPhoneNumber: (value: string) => void;

  dateOfBirth: string;
  setDateOfBirth: (value: string) => void;
};

export default function PersonalDetails({
  fullName,
  setFullName,
  phoneNumber,
  setPhoneNumber,
  dateOfBirth,
  setDateOfBirth,
}: PersonalDetailsProps) {
  const inputClass =
    'h-9 w-full rounded-md border border-transparent bg-[#EEF3FF] px-3 text-xs text-[#24334F] outline-none transition focus:border-[#FF650F] focus:ring-2 focus:ring-[#FF650F]/10';

  const labelClass =
    'mb-1 block text-[11px] font-semibold text-[#172B4D]';

  return (
    <section className="border-b border-[#E7ECF7] py-5">
      {/* Section Header */}
      <div className="mb-4 flex items-center justify-between">
        <h3 className="text-sm font-semibold">
          Personal Details
        </h3>

        <ContactRound
          size={15}
          className="text-[#52688C]"
        />
      </div>

      {/* Personal Details Form */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {/* Full Name */}
        <label>
          <span className={labelClass}>
            Full Name <span className="text-[#FF650F]">*</span>
          </span>

          <input
            type="text"
            className={inputClass}
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            required
          />
        </label>

        {/* Phone Number */}
        <label>
          <span className={labelClass}>
            Phone Number <span className="text-[#FF650F]">*</span>
          </span>

          <span className="relative block">
            <input
              type="tel"
              className={`${inputClass} pr-9`}
              value={phoneNumber}
              onChange={(e) => setPhoneNumber(e.target.value)}
              required
            />

            <Phone
              size={13}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-[#52688C]"
            />
          </span>
        </label>

        {/* Date of Birth */}
        <label className="sm:col-span-1">
          <span className={labelClass}>
            Date of Birth
          </span>

          <span className="relative block">
            <input
              type="date"
              className={`${inputClass} pr-8`}
              value={dateOfBirth}
              onChange={(e) => setDateOfBirth(e.target.value)}
            />

            <CalendarDays
              size={13}
              className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[#52688C]"
            />
          </span>
        </label>
      </div>
    </section>
  );
}
