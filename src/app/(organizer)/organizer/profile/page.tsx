'use client';

import { useState } from 'react';

export default function OrganizerProfilePage() {
  const [isConfirmSaveOpen, setIsConfirmSaveOpen] = useState(false);

  // DATA AKUN - NANTI DIAMBIL DARI BACKEND
  const nik = '';
  const nib = '';
  const username = '';
  const email = '';

  return (
    <div className="flex flex-col items-center w-full h-fit gap-y-6 px-8 py-6">
      {/* EDIT PROFILE */}
      <div className="relative flex flex-col items-start w-full max-w-[768px] h-fit gap-y-6 p-6 rounded-xl bg-white shadow-[0px_4px_16px_-2px_#061B3A0A,0px_1px_3px_0px_#061B3A05]">
        {/* HEADER */}
        <div className="flex flex-col items-start w-full h-fit gap-y-1 pb-4 border-b-2 border-[#EFF4FF]">
          <h2 className="font-sans font-semibold text-xl leading-7 tracking-[-0.5px] text-[#061B3A]">
            Edit Profile
          </h2>

          <p className="font-sans font-normal text-sm leading-5 text-[#4D5E81]">
            Edit your organization information and profile details.
          </p>
        </div>

        {/* ORGANIZATION LOGO */}
        <div className="flex flex-row items-center justify-between w-full h-fit gap-x-4 p-4 rounded-lg bg-[#EFF4FF]">
          <div className="flex flex-row items-center gap-x-3">
            {/* LOGO PREVIEW */}
            <div className="flex flex-row items-center justify-center w-14 h-14 rounded-lg bg-white border border-[#E2E8F0]">
              <img
                src="/jovlen-sporty.svg"
                alt="Organization Logo"
                className="w-10 h-10 object-contain"
              />
            </div>

            {/* LOGO INFORMATION */}
            <div className="flex flex-col items-start gap-y-1">
              <span className="font-sans font-semibold text-sm text-[#061B3A]">
                Organization Logo *
              </span>

              <p className="font-sans font-normal text-xs text-[#4D5E81]">
                Required. Recommended size: 400 × 400 px. JPG, PNG, or SVG.
              </p>
            </div>
          </div>

          {/* CHANGE LOGO */}
          <label
            htmlFor="organizationLogo"
            className="flex flex-row items-center justify-center gap-x-2 w-fit h-9 px-4 rounded-md bg-white border border-[#E2E8F0] font-sans font-semibold text-xs text-[#061B3A] cursor-pointer"
          >
            Change Logo
          </label>

          <input
            type="file"
            id="organizationLogo"
            name="organizationLogo"
            accept="image/jpeg,image/png,image/svg+xml"
            className="hidden"
          />
        </div>

        {/* ORGANIZATION DETAILS */}
        <div className="grid grid-cols-2 w-full h-fit gap-x-4 gap-y-4">
          {/* ORGANIZATION NAME */}
          <div className="flex flex-col items-start w-full gap-y-1">
            <label
              htmlFor="organizationName"
              className="font-sans font-semibold text-sm text-[#061B3A]"
            >
              Organization Name *
            </label>

            <input
              type="text"
              id="organizationName"
              name="organizationName"
              placeholder="Enter organization name"
              required
              className="w-full h-10 px-4 rounded-lg bg-[#EFF4FF] text-sm text-[#061B3A] outline-none"
            />
          </div>

          {/* FULL NAME */}
          <div className="flex flex-col items-start w-full gap-y-1">
            <label
              htmlFor="fullName"
              className="font-sans font-semibold text-sm text-[#061B3A]"
            >
              Full Name *
            </label>

            <div className="relative w-full">
              <input
                type="text"
                id="fullName"
                name="fullName"
                placeholder="Enter PIC full name"
                required
                className="w-full h-10 pl-4 pr-10 rounded-lg bg-[#EFF4FF] text-sm text-[#061B3A] outline-none"
              />

              <img
                src="/user.svg"
                alt=""
                className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4"
              />
            </div>
          </div>

          {/* NIK - READ ONLY */}
          <div className="flex flex-col items-start w-full gap-y-1">
            <div className="flex flex-row items-center justify-between w-full">
              <label
                htmlFor="nik"
                className="font-sans font-semibold text-sm text-[#061B3A]"
              >
                NIK (National ID Number) *
              </label>

              <div className="flex flex-row items-center gap-x-1">
                <img src="/padlock.svg" alt="" className="w-3 h-3" />

                <span className="font-sans text-xs text-[#4D5E81]">
                  16 Digits
                </span>
              </div>
            </div>

            <div className="relative w-full">
              <input
                type="text"
                id="nik"
                name="nik"
                value={nik}
                readOnly
                tabIndex={-1}
                placeholder="NIK from registration"
                className="w-full h-10 pl-4 pr-10 rounded-lg bg-[#EFF4FF] text-sm text-[#061B3A] outline-none cursor-default"
              />

              <img
                src="/padlock.svg"
                alt=""
                className="absolute right-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 pointer-events-none"
              />
            </div>

            <p className="font-sans text-xs text-[#4D5E81]">
              NIK cannot be changed after registration.
            </p>
          </div>

          {/* NIB - READ ONLY */}
          <div className="flex flex-col items-start w-full gap-y-1">
            <div className="flex flex-row items-center justify-between w-full">
              <label
                htmlFor="nib"
                className="font-sans font-semibold text-sm text-[#061B3A]"
              >
                NIB (Business Identification Number) *
              </label>

              <div className="flex flex-row items-center gap-x-1">
                <img src="/padlock.svg" alt="" className="w-3 h-3" />

                <span className="font-sans text-xs text-[#4D5E81]">
                  13 Digits
                </span>
              </div>
            </div>

            <div className="relative w-full">
              <input
                type="text"
                id="nib"
                name="nib"
                value={nib}
                readOnly
                tabIndex={-1}
                placeholder="NIB from registration"
                className="w-full h-10 pl-4 pr-10 rounded-lg bg-[#EFF4FF] text-sm text-[#061B3A] outline-none cursor-default"
              />

              <img
                src="/padlock.svg"
                alt=""
                className="absolute right-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 pointer-events-none"
              />
            </div>

            <p className="font-sans text-xs text-[#4D5E81]">
              NIB cannot be changed after registration.
            </p>
          </div>

          {/* PHONE NUMBER */}
          <div className="flex flex-col items-start w-full gap-y-1">
            <label
              htmlFor="phoneNumber"
              className="font-sans font-semibold text-sm text-[#061B3A]"
            >
              Phone Number *
            </label>

            <div className="relative w-full">
              <input
                type="tel"
                id="phoneNumber"
                name="phoneNumber"
                placeholder="Enter phone number"
                required
                className="w-full h-10 pl-4 pr-10 rounded-lg bg-[#EFF4FF] text-sm text-[#061B3A] outline-none"
              />

              <img
                src="/phone-number.svg"
                alt=""
                className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4"
              />
            </div>
          </div>

          {/* NPWP */}
          <div className="flex flex-col items-start w-full gap-y-1">
            <div className="flex flex-row items-center justify-between w-full">
              <label
                htmlFor="npwp"
                className="font-sans font-semibold text-sm text-[#061B3A]"
              >
                NPWP (Tax ID)
              </label>

              <span className="px-2 rounded bg-[#EFF4FF] font-sans text-xs text-[#52688C]">
                Optional
              </span>
            </div>

            <input
              type="text"
              id="npwp"
              name="npwp"
              placeholder="Enter NPWP"
              className="w-full h-10 px-4 rounded-lg bg-[#EFF4FF] text-sm text-[#061B3A] outline-none"
            />
          </div>

          {/* BUSINESS ADDRESS */}
          <div className="flex flex-col items-start w-full gap-y-1 col-span-2">
            <label
              htmlFor="businessAddress"
              className="font-sans font-semibold text-sm text-[#061B3A]"
            >
              Business Address *
            </label>

            <textarea
              id="businessAddress"
              name="businessAddress"
              placeholder="Enter business address"
              required
              className="w-full h-20 p-4 rounded-lg bg-[#EFF4FF] text-sm text-[#061B3A] outline-none resize-none"
            />
          </div>
        </div>
      </div>

      {/* ACCOUNT INFORMATION */}
      <div className="flex flex-col items-start w-full max-w-[768px] h-fit gap-y-4 p-6 rounded-xl bg-[#EFF4FF]">
        {/* HEADING */}
        <div className="flex flex-row items-center gap-x-2">
          <img src="/padlock.svg" alt="" className="w-4 h-4" />

          <h3 className="font-sans font-semibold text-base text-[#061B3A]">
            Account Information
          </h3>
        </div>

        {/* ACCOUNT INFORMATION GRID */}
        <div className="grid grid-cols-3 w-full gap-x-3">
          {/* USERNAME - READ ONLY */}
          <div className="flex flex-col gap-y-1 p-3 rounded-lg bg-white">
            <div className="flex flex-row items-center justify-between">
              <label
                htmlFor="username"
                className="font-sans font-semibold text-xs text-[#061B3A]"
              >
                Username
              </label>
            </div>

            <input
              type="text"
              id="username"
              name="username"
              placeholder="Enter username"
              className="w-full h-8 px-2 rounded-md bg-[#EFF4FF] text-xs text-[#061B3A] outline-none"
            />
          </div>

          {/* EMAIL ADDRESS - READ ONLY */}
          <div className="flex flex-col gap-y-1 p-3 rounded-lg bg-white">
            <div className="flex flex-row items-center justify-between">
              <label
                htmlFor="email"
                className="font-sans font-semibold text-xs text-[#061B3A]"
              >
                Email Address
              </label>
            </div>

            <input
              type="email"
              id="email"
              name="email"
              placeholder="Enter email address"
              className="w-full h-8 px-2 rounded-md bg-[#EFF4FF] text-xs text-[#061B3A] outline-none"
            />
          </div>

          {/* ACCOUNT ROLE - PERMANENT */}
          <div className="flex flex-col gap-y-2 p-3 rounded-lg bg-white">
            <div className="flex flex-row items-center justify-between">
              <span className="font-sans font-semibold text-xs text-[#061B3A]">
                Account Role
              </span>

              <img
                src="/padlock.svg"
                alt="Permanent Account Role"
                className="w-3.5 h-3.5"
              />
            </div>

            <div className="flex flex-row items-center">
              <span className="px-2 py-0.5 rounded-full bg-[#061B3A] font-sans font-bold text-[10px] text-white">
                EVENT ORGANIZER
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* ACTION BUTTONS */}
      <div className="flex flex-row items-center justify-end w-full max-w-[768px] gap-x-4">
        {/* DISCARD CHANGES */}
        <button
          type="button"
          className="font-sans font-medium text-xs text-[#061B3A] cursor-pointer"
        >
          Discard Changes
        </button>

        {/* SAVE CHANGES */}
        <button
          type="button"
          onClick={() => setIsConfirmSaveOpen(true)}
          className="flex flex-row items-center justify-center gap-x-2 h-10 px-6 rounded-lg bg-[#FF6B1A] font-sans font-semibold text-xs text-white cursor-pointer"
        >
          <img src="/save-changes.svg" alt="" className="w-3.5 h-3.5" />
          Save Changes
        </button>
      </div>

      {/* CONFIRMATION DIALOG MODAL */}
      {isConfirmSaveOpen && (
        <div className="fixed inset-0 z-50 flex flex-row items-center justify-center bg-[#061B3A]/50 backdrop-blur-xs">
          <div className="relative flex flex-col items-center w-full max-w-[448px] gap-y-4 p-6 rounded-2xl bg-white border border-[#EFF4FF] shadow-[0px_20px_30px_-6px_#061B3A1F]">
            {/* MODAL TITLE */}
            <h3 className="font-sans font-bold text-xl text-[#061B3A]">
              Confirm Save
            </h3>

            {/* MODAL DESCRIPTION */}
            <p className="font-sans font-normal text-sm leading-5 text-[#4D5E81] text-center">
              Are you sure you want to save the changes to your organization
              profile?
            </p>

            {/* CLOSE BUTTON */}
            <button
              type="button"
              onClick={() => setIsConfirmSaveOpen(false)}
              className="absolute top-4 right-4 flex items-center justify-center w-8 h-8 cursor-pointer"
            >
              <img src="/close.svg" alt="Close" className="w-3 h-3" />
            </button>

            {/* MODAL ACTIONS */}
            <div className="flex flex-row items-center w-full gap-x-2 mt-2">
              {/* CANCEL */}
              <button
                type="button"
                onClick={() => setIsConfirmSaveOpen(false)}
                className="flex-1 h-10 rounded-xl border border-[#EFF4FF] bg-white font-sans font-semibold text-sm text-[#061B3A] cursor-pointer"
              >
                Cancel
              </button>

              {/* CONFIRM SAVE */}
              <button
                type="button"
                onClick={() => {
                  // TODO: Hubungkan dengan fungsi update organizer profile
                  setIsConfirmSaveOpen(false);
                }}
                className="flex-1 flex flex-row items-center justify-center gap-x-2 h-10 rounded-xl bg-[#FF6B1A] font-sans font-semibold text-sm text-white cursor-pointer"
              >
                <img src="/check.svg" alt="" className="w-3 h-3" />
                Confirm Save
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
