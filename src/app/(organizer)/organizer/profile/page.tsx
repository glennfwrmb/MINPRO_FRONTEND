
"use client";

import { useRef, useState } from "react";
import type { ChangeEvent, FormEvent } from "react";
import Link from "next/link";
import OrganizerProfileTabs from "@/components/organizer/ProfileTabs";
import {
  Building2,
  Camera,
  Check,
  ChevronDown,
  ChevronRight,
  CircleHelp,
  CreditCard,
  FileText,
  IdCard,
  LockKeyhole,
  Mail,
  MapPin,
  Phone,
  RefreshCw,
  Save,
  Shield,
  UserRound,
  X,
} from "lucide-react";

type OrganizerForm = {
  organizationName: string;
  fullName: string;
  nik: string;
  nib: string;
  phoneNumber: string;
  npwp: string;
  businessAddress: string;
};

const initialForm: OrganizerForm = {
  organizationName: "Apex Marathon Organizers Ltd",
  fullName: "Bambang Surya Wijaya",
  nik: "3171052408890003",
  nib: "9120004520192",
  phoneNumber: "+62 812-9842-1100",
  npwp: "09.254.681.4-013.000",
  businessAddress:
    "Gedung Cyber 2 Lantai 14, Jl. H. R. Rasuna Said Blok X-5, Jakarta Selatan 12950",
};

const inputClass =
  "h-[44px] w-full rounded-[8px] border border-transparent bg-[#EEF2FF] pl-[40px] pr-[14px] text-[13px] font-medium text-[#071B3A] outline-none transition focus:border-[#FE650E] focus:bg-white";

const labelClass =
  "mb-[8px] block text-[13px] font-semibold leading-[18px] text-[#071B3A]";

export default function OrganizerProfilePage() {
  const [form, setForm] = useState<OrganizerForm>(initialForm);
  const [savedForm, setSavedForm] = useState<OrganizerForm>(initialForm);

  const [logo, setLogo] = useState<string | null>(null);
  const [savedLogo, setSavedLogo] = useState<string | null>(null);

  const [showSuccess, setShowSuccess] = useState(false);
  const [showAccountMenu, setShowAccountMenu] = useState(false);
  const [showConfirmModal, setShowConfirmModal] = useState(false);

  const fileInputRef = useRef<HTMLInputElement>(null);

  const updateField = (field: keyof OrganizerForm, value: string) => {
    setForm((previous) => ({
      ...previous,
      [field]: value,
    }));

    setShowSuccess(false);
  };

  const handleLogoChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];

    if (!file) return;

    if (!["image/jpeg", "image/png", "image/svg+xml"].includes(file.type)) {
      alert("Please upload a JPG, PNG, or SVG image.");
      event.target.value = "";
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      alert("Logo size must not exceed 5 MB.");
      event.target.value = "";
      return;
    }

    const reader = new FileReader();

    reader.onload = () => {
      if (typeof reader.result === "string") {
        setLogo(reader.result);
        setShowSuccess(false);
      }
    };

    reader.readAsDataURL(file);
  };

  const handleDiscard = () => {
    setForm({ ...savedForm });
    setLogo(savedLogo);
    setShowSuccess(false);
    setShowConfirmModal(false);
  };

  const handleSave = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (
      !form.organizationName.trim() ||
      !form.fullName.trim() ||
      !form.phoneNumber.trim() ||
      !form.businessAddress.trim()
    ) {
      alert("Please complete all required fields.");
      return;
    }

    setShowSuccess(false);
    setShowConfirmModal(true);
  };

  const handleConfirmSave = () => {
    setSavedForm({ ...form });
    setSavedLogo(logo);
    setShowConfirmModal(false);
    setShowSuccess(true);
  };

  const handleCloseModal = () => {
    setShowConfirmModal(false);
  };

  return (
    <div
      className="min-h-screen bg-[#F7F8FC] text-[#071B3A]"
      style={{ fontFamily: '"Plus Jakarta Sans", sans-serif' }}
    >
      {/* ================= HEADER ================= */}

      <header className="relative z-20 w-full border-b border-[#EDF0F7] bg-white">
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-10 lg:px-16">
          <div className="flex items-center gap-9">
            <Link href="/" className="flex items-center gap-2.5">
              <div className="flex h-10 w-10 items-center justify-center rounded-[10px] bg-[#071B3A] text-[16px] font-extrabold italic text-white">
                JL
              </div>

              <span className="text-[20px] font-extrabold tracking-[-0.5px] text-[#071B3A]">
                Jovlen
              </span>
            </Link>

            <nav className="hidden items-center gap-7 md:flex">
              <Link
                href="/events"
                className="text-[13px] font-medium text-[#44474E] hover:text-[#FE650E]"
              >
                Explore Events
              </Link>

              <Link
                href="/help"
                className="text-[13px] font-medium text-[#44474E] hover:text-[#FE650E]"
              >
                Help
              </Link>
            </nav>
          </div>

          <div className="relative">
            <button
              type="button"
              onClick={() => setShowAccountMenu((previous) => !previous)}
              className="flex items-center gap-[10px] rounded-full border border-[#E2E8F5] bg-[#F0F4FF] px-[12px] py-[8px]"
            >
              <div className="flex h-[30px] w-[30px] items-center justify-center rounded-full bg-[#FE650E] text-white">
                <UserRound size={16} />
              </div>

              <span className="hidden text-[12px] font-semibold text-[#071B3A] sm:block">
                Apex Marathon Organizers
              </span>

              <span className="hidden rounded-full bg-[#071B3A] px-[8px] py-[4px] text-[9px] font-bold tracking-[0.4px] text-white lg:block">
                EVENT ORGANIZER
              </span>

              <ChevronDown size={14} className="text-[#071B3A]" />
            </button>

            {showAccountMenu && (
              <div className="absolute right-0 top-[calc(100%+8px)] z-30 w-[220px] rounded-[10px] border border-[#EDF0F7] bg-white p-[8px] shadow-lg">
                <Link
                  href="/organizer/profile"
                  className="block rounded-[6px] px-[12px] py-[10px] text-[13px] hover:bg-[#F0F4FF]"
                >
                  My Account
                </Link>

                <Link
                  href="/organizer"
                  className="block rounded-[6px] px-[12px] py-[10px] text-[13px] hover:bg-[#F0F4FF]"
                >
                  Organizer Dashboard
                </Link>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* ================= ACCOUNT HEADER ================= */}

      <section className="border-b border-[#EDF0F7] bg-white">
        <div className="mx-auto max-w-[1152px] px-[24px] pt-[24px] lg:px-[0px]">
          <div className="mb-[10px] flex items-center gap-[5px] text-[12px] text-[#64748B]">
            <Link href="/" className="hover:text-[#FE650E]">
              Home
            </Link>

            <ChevronRight size={12} />

            <span>My Account</span>
          </div>

          <div className="flex flex-wrap items-center gap-[12px]">
            <h1 className="text-[28px] font-extrabold tracking-[-0.7px] text-[#071B3A]">
              My Account
            </h1>

            <span className="rounded-full bg-[#071B3A] px-[10px] py-[5px] text-[10px] font-bold tracking-[0.5px] text-white">
              EVENT ORGANIZER
            </span>
          </div>

          <p className="mt-[5px] text-[13px] text-[#64748B]">
            Manage your organization profile and account information.
          </p>

          <div className="mt-[30px]">
            <OrganizerProfileTabs />
          </div>
        </div>
      </section>

      {/* ================= MAIN ================= */}

      <main className="mx-auto max-w-[1152px] px-[24px] pb-[80px] pt-[28px] lg:px-0">
        <form onSubmit={handleSave}>
          {/* ================= EDIT PROFILE CARD ================= */}

          <section className="rounded-[12px] bg-white px-[40px] pb-[44px] pt-[40px] shadow-[0_1px_3px_rgba(0,0,0,0.02)]">
            <div className="mb-[36px]">
              <h2 className="text-[26px] font-extrabold tracking-[-0.6px] text-[#071B3A]">
                Edit Profile
              </h2>

              <p className="mt-[6px] text-[13px] text-[#64748B]">
                Edit your organization information and profile details.
              </p>
            </div>

            {/* ================= ORGANIZATION LOGO ================= */}

            <div className="mb-[28px] flex flex-col gap-[18px] rounded-[12px] bg-[#EEF2FF] px-[20px] py-[18px] sm:flex-row sm:items-center">
              <div className="flex min-w-0 flex-1 items-center gap-[18px]">
                <div className="flex h-[100px] w-[100px] shrink-0 items-center justify-center overflow-hidden rounded-[10px] border border-[#E5EAF5] bg-white shadow-sm">
                  {logo ? (
                    <img
                      src={logo}
                      alt="Organization Logo"
                      className="h-full w-full object-contain"
                    />
                  ) : (
                    <div className="flex flex-col items-center justify-center">
                      <span className="text-[26px] font-black italic leading-none text-[#071B3A]">
                        JL
                      </span>

                      <span className="mt-[3px] text-[10px] font-bold text-[#071B3A]">
                        JOVLEN
                      </span>
                    </div>
                  )}
                </div>

                <div className="min-w-0">
                  <h3 className="text-[15px] font-bold text-[#071B3A]">
                    Organization Logo
                    <span className="ml-[3px] text-red-500">*</span>
                  </h3>

                  <p className="mt-[6px] text-[12px] leading-[19px] text-[#64748B]">
                    Required. Recommended size: 400 × 400 px. JPG, PNG, or SVG.
                  </p>
                </div>
              </div>

              <input
                ref={fileInputRef}
                type="file"
                accept=".jpg,.jpeg,.png,.svg,image/jpeg,image/png,image/svg+xml"
                onChange={handleLogoChange}
                className="hidden"
              />

              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="flex h-[40px] shrink-0 items-center justify-center gap-[7px] rounded-[8px] border border-[#E5EAF5] bg-white px-[16px] text-[12px] font-semibold text-[#44474E] hover:border-[#FE650E]"
              >
                <Camera size={15} />
                Change Logo
              </button>
            </div>

            {/* ================= PROFILE FORM FIELDS ================= */}

            <div className="grid grid-cols-1 gap-x-[24px] gap-y-[22px] md:grid-cols-2">
              {/* ORGANIZATION NAME */}

              <div>
                <label htmlFor="organizationName" className={labelClass}>
                  Organization Name <span className="text-red-500">*</span>
                </label>

                <div className="relative">
                  <Building2
                    size={17}
                    className="absolute left-[14px] top-1/2 -translate-y-1/2 text-[#64748B]"
                  />

                  <input
                    id="organizationName"
                    required
                    value={form.organizationName}
                    onChange={(event) =>
                      updateField("organizationName", event.target.value)
                    }
                    className={inputClass}
                  />
                </div>
              </div>

              {/* FULL NAME */}

              <div>
                <label htmlFor="fullName" className={labelClass}>
                  Full Name <span className="text-red-500">*</span>
                </label>

                <div className="relative">
                  <IdCard
                    size={17}
                    className="absolute left-[14px] top-1/2 -translate-y-1/2 text-[#64748B]"
                  />

                  <input
                    id="fullName"
                    required
                    value={form.fullName}
                    onChange={(event) =>
                      updateField("fullName", event.target.value)
                    }
                    className={inputClass}
                  />
                </div>
              </div>

              {/* NIK */}

              <div>
                <div className="mb-[8px] flex items-center justify-between gap-[8px]">
                  <label
                    htmlFor="nik"
                    className="text-[13px] font-semibold text-[#071B3A]"
                  >
                    NIK (National ID Number)
                    <span className="ml-[3px] text-red-500">*</span>
                  </label>

                  <span className="flex shrink-0 items-center gap-[4px] text-[11px] text-[#64748B]">
                    <LockKeyhole size={11} />
                    16 Digits
                  </span>
                </div>

                <div className="relative">
                  <CreditCard
                    size={17}
                    className="absolute left-[14px] top-1/2 -translate-y-1/2 text-[#64748B]"
                  />

                  <input
                    id="nik"
                    value={form.nik}
                    readOnly
                    className={`${inputClass} cursor-not-allowed`}
                  />

                  <LockKeyhole
                    size={14}
                    className="absolute right-[13px] top-1/2 -translate-y-1/2 text-[#64748B]"
                  />
                </div>

                <p className="mt-[7px] text-[11px] text-[#64748B]">
                  NIK cannot be changed after registration.
                </p>
              </div>

              {/* NIB */}

              <div>
                <div className="mb-[8px] flex items-center justify-between gap-[8px]">
                  <label
                    htmlFor="nib"
                    className="text-[13px] font-semibold text-[#071B3A]"
                  >
                    NIB (Business Identification Number)
                    <span className="ml-[3px] text-red-500">*</span>
                  </label>

                  <span className="flex shrink-0 items-center gap-[4px] text-[11px] text-[#64748B]">
                    <LockKeyhole size={11} />
                    13 Digits
                  </span>
                </div>

                <div className="relative">
                  <FileText
                    size={17}
                    className="absolute left-[14px] top-1/2 -translate-y-1/2 text-[#64748B]"
                  />

                  <input
                    id="nib"
                    value={form.nib}
                    readOnly
                    className={`${inputClass} cursor-not-allowed`}
                  />

                  <LockKeyhole
                    size={14}
                    className="absolute right-[13px] top-1/2 -translate-y-1/2 text-[#64748B]"
                  />
                </div>

                <p className="mt-[7px] text-[11px] text-[#64748B]">
                  NIB cannot be changed after registration.
                </p>
              </div>

              {/* PHONE NUMBER */}

              <div>
                <label htmlFor="phoneNumber" className={labelClass}>
                  Phone Number <span className="text-red-500">*</span>
                </label>

                <div className="relative">
                  <Phone
                    size={17}
                    className="absolute left-[14px] top-1/2 -translate-y-1/2 text-[#64748B]"
                  />

                  <input
                    id="phoneNumber"
                    type="tel"
                    required
                    value={form.phoneNumber}
                    onChange={(event) =>
                      updateField("phoneNumber", event.target.value)
                    }
                    className={inputClass}
                  />
                </div>
              </div>

              {/* NPWP */}

              <div>
                <div className="mb-[8px] flex items-center justify-between">
                  <label
                    htmlFor="npwp"
                    className="text-[13px] font-semibold text-[#071B3A]"
                  >
                    NPWP (Tax ID)
                  </label>

                  <span className="rounded-[4px] bg-[#E7ECFA] px-[6px] py-[2px] text-[10px] font-semibold text-[#64748B]">
                    Optional
                  </span>
                </div>

                <div className="relative">
                  <FileText
                    size={17}
                    className="absolute left-[14px] top-1/2 -translate-y-1/2 text-[#64748B]"
                  />

                  <input
                    id="npwp"
                    value={form.npwp}
                    onChange={(event) =>
                      updateField("npwp", event.target.value)
                    }
                    className={inputClass}
                  />
                </div>
              </div>

              {/* BUSINESS ADDRESS */}

              <div className="md:col-span-2">
                <label htmlFor="businessAddress" className={labelClass}>
                  Business Address <span className="text-red-500">*</span>
                </label>

                <div className="relative">
                  <MapPin
                    size={17}
                    className="absolute left-[14px] top-[15px] text-[#64748B]"
                  />

                  <textarea
                    id="businessAddress"
                    required
                    rows={3}
                    value={form.businessAddress}
                    onChange={(event) =>
                      updateField("businessAddress", event.target.value)
                    }
                    className="min-h-[96px] w-full resize-none rounded-[8px] border border-transparent bg-[#EEF2FF] py-[14px] pl-[40px] pr-[14px] text-[13px] font-medium leading-[21px] text-[#071B3A] outline-none focus:border-[#FE650E] focus:bg-white"
                  />
                </div>
              </div>
            </div>
          </section>

          {/* ================= ACCOUNT INFORMATION ================= */}

          <section className="mt-[40px] rounded-[12px] bg-[#EEF2FF] px-[40px] py-[36px]">
            <div className="mb-[24px] flex items-center gap-[9px]">
              <CircleHelp size={19} className="text-[#071B3A]" />

              <h2 className="text-[20px] font-bold tracking-[-0.3px] text-[#071B3A]">
                Account Information
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-[16px] md:grid-cols-3">
              {/* USERNAME */}

              <div className="rounded-[10px] bg-white p-[16px] shadow-[0_1px_2px_rgba(0,0,0,0.03)]">
                <div className="mb-[9px] flex items-center justify-between">
                  <label className="text-[12px] font-semibold text-[#071B3A]">
                    Username
                  </label>

                  <UserRound size={14} className="text-[#64748B]" />
                </div>

                <div className="rounded-[7px] bg-[#EEF2FF] px-[12px] py-[11px] font-mono text-[12px] font-semibold text-[#071B3A]">
                  apex_eo_official
                </div>
              </div>

              {/* EMAIL ADDRESS */}

              <div className="rounded-[10px] bg-white p-[16px] shadow-[0_1px_2px_rgba(0,0,0,0.03)]">
                <div className="mb-[9px] flex items-center justify-between">
                  <label className="text-[12px] font-semibold text-[#071B3A]">
                    Email Address
                  </label>

                  <Mail size={14} className="text-[#64748B]" />
                </div>

                <div className="overflow-hidden text-ellipsis whitespace-nowrap rounded-[7px] bg-[#EEF2FF] px-[12px] py-[11px] text-[12px] font-medium text-[#071B3A]">
                  organizer@apexmarathon.com
                </div>
              </div>

              {/* ACCOUNT ROLE */}

              <div className="rounded-[10px] bg-white p-[16px] shadow-[0_1px_2px_rgba(0,0,0,0.03)]">
                <div className="mb-[9px] flex items-center justify-between">
                  <label className="text-[12px] font-semibold text-[#071B3A]">
                    Account Role
                  </label>

                  <Shield size={14} className="text-[#64748B]" />
                </div>

                <div className="flex min-h-[37px] items-center">
                  <span className="inline-flex h-[19px] items-center rounded-full bg-[#071B3A] px-[8px] text-[11px] font-bold leading-[11px] tracking-[0.55px] text-white">
                    EVENT ORGANIZER
                  </span>
                </div>
              </div>
            </div>
          </section>

          {/* ================= BOTTOM ACTIONS BAR ================= */}

          <div className="mt-[24px] flex min-h-[69px] w-full items-center justify-end gap-[16px] px-[24px]">
            <button
              type="button"
              onClick={handleDiscard}
              className="flex h-[37px] items-center justify-center rounded-[8px] px-[24px] py-[10px] text-[14px] font-semibold leading-[16.8px] tracking-[0.14px] text-[#44474E] transition hover:bg-[#E9ECF5]"
            >
              Discard Changes
            </button>

            <button
              type="submit"
              className="flex h-[41px] items-center justify-center gap-[4px] rounded-[8px] bg-[#FE650E] px-[28px] py-[12px] text-[14px] font-semibold leading-[16.8px] tracking-[0.14px] text-white shadow-[0_4px_6px_-1px_rgba(0,0,0,0.1),0_2px_4px_-2px_rgba(0,0,0,0.1)] transition hover:bg-[#E85B00]"
            >
              <Save size={15} />
              Save Changes
            </button>
          </div>
        </form>
      </main>

      {/* ================= CONFIRM PROFILE UPDATES MODAL ================= */}

      {showConfirmModal && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#071B3A]/45 px-[16px] py-[24px] backdrop-blur-[3px]"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              handleCloseModal();
            }
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="confirm-profile-title"
            aria-describedby="confirm-profile-description"
            className="relative w-full max-w-[448px] rounded-[12px] bg-white p-[24px] shadow-[0_20px_50px_rgba(0,0,0,0.15)]"
          >
            {/* HEADER ICON */}

            <div className="absolute left-[24px] top-[24px] flex h-[40px] w-[40px] items-center justify-center rounded-full bg-[#EFF4FF]">
              <RefreshCw
                size={19}
                strokeWidth={2}
                className="text-[#FE650E]"
              />
            </div>

            {/* CLOSE BUTTON */}

            <button
              type="button"
              onClick={handleCloseModal}
              aria-label="Close modal"
              className="absolute right-[20px] top-[20px] flex h-[24px] w-[24px] items-center justify-center text-[#4A474E] transition hover:text-[#071B3A]"
            >
              <X size={16} strokeWidth={1.8} />
            </button>

            {/* HEADING AND DESCRIPTION */}

            <div className="mb-[16px] ml-[56px] pr-[12px]">
              <h2
                id="confirm-profile-title"
                className="text-[18px] font-bold leading-[24px] tracking-[-0.3px] text-[#071B3A]"
              >
                Confirm Profile Updates
              </h2>

              <p
                id="confirm-profile-description"
                className="mt-[6px] text-[12px] font-normal leading-[20px] text-[#4A474E]"
              >
                Are you sure you want to save these changes to your organization
                profile? Please review the information below before continuing.
              </p>
            </div>

            {/* BACKGROUND + BORDER INFORMATION */}

            <div className="rounded-[12px] border border-[#DEE9FC] bg-[#EFF4FF] px-[16px] py-[12px]">
              {/* ORGANIZATION NAME ROW */}

              <div className="flex min-h-[18px] items-center justify-between gap-[12px]">
                <span className="shrink-0 text-[12px] font-normal leading-[18px] tracking-[0px] text-[#4A474E]">
                  Organization Name:
                </span>

                <span className="min-w-0 text-right text-[12px] font-semibold leading-[18px] tracking-[0px] text-[#071B3A]">
                  {form.organizationName}
                </span>
              </div>

              {/* REPRESENTATIVE ROW */}

              <div className="mt-[0px] flex min-h-[18px] items-center justify-between gap-[12px]">
                <span className="shrink-0 text-[12px] font-normal leading-[18px] tracking-[0px] text-[#4A474E]">
                  Representative:
                </span>

                <span className="min-w-0 text-right text-[12px] font-semibold leading-[18px] tracking-[0px] text-[#071B3A]">
                  {form.fullName}
                </span>
              </div>
            </div>

            {/* MODAL ACTIONS CONTAINER */}

            <div className="mt-[12px] flex min-h-[41px] w-full flex-wrap items-center justify-end gap-[7.99px] py-[4px]">
              {/* CANCEL BUTTON */}

              <button
                type="button"
                onClick={handleCloseModal}
                className="flex h-[37px] items-center justify-center rounded-[8px] px-[16px] py-[10px] text-[14px] font-semibold leading-[16.8px] tracking-[0.14px] text-[#4A474E] transition hover:bg-[#F0F4FF]"
              >
                Cancel
              </button>

              {/* CONFIRM AND SAVE BUTTON */}

              <button
                type="button"
                onClick={handleConfirmSave}
                className="flex h-[37px] items-center justify-center gap-[4px] rounded-[8px] bg-[#FE650E] px-[24px] py-[10px] text-[14px] font-semibold leading-[16.8px] tracking-[0.14px] text-white shadow-[0_1px_2px_0px_rgba(0,0,0,0.05)] transition hover:bg-[#E85B00]"
              >
                <Check
                  size={13}
                  strokeWidth={2.5}
                  className="shrink-0 text-white"
                />

                <span>Confirm &amp; Save</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ================= SUCCESS NOTIFICATION ================= */}

      {showSuccess && (
        <div
          role="status"
          className="fixed bottom-[28px] right-[28px] z-50 flex max-w-[360px] items-start gap-[12px] rounded-[10px] border border-[#D9E8DD] bg-white px-[18px] py-[15px] shadow-lg"
        >
          <div className="flex h-[30px] w-[30px] shrink-0 items-center justify-center rounded-full bg-[#E7F7ED] text-[#198754]">
            <Shield size={17} />
          </div>

          <div className="flex-1">
            <p className="text-[13px] font-bold text-[#071B3A]">
              Profile Updated
            </p>

            <p className="mt-[3px] text-[12px] leading-[18px] text-[#64748B]">
              Your organization profile changes have been saved in this preview.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setShowSuccess(false)}
            aria-label="Close notification"
            className="text-[#64748B] hover:text-[#071B3A]"
          >
            <X size={16} />
          </button>
        </div>
      )}
    </div>
  );
}
