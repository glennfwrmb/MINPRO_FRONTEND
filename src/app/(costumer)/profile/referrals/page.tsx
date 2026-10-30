
"use client";

import { useState } from "react";
import { CircleDot } from "lucide-react";

// ========================================
// TYPES
// ========================================

type PointStatus =
  | "AVAILABLE"
  | "PARTIALLY_USED"
  | "FULLY_USED"
  | "EXPIRED";

type PointLot = {
  id: string;
  pointsRemaining: number;
  description: string;
  creditedAt: string;
  expiresAt: string;
  expirationNote: string;
  status: PointStatus;
  expiresSoon?: boolean;
  redeemedAt?: string;
};

// ========================================
// POINT LOTS DATA
// ========================================

// Data sementara dikosongkan agar tampil Empty State.
// Nanti array ini diganti dengan data dari API backend.
const pointLots: PointLot[] = [];

// Referral code sementara.
// Nanti diambil dari akun customer yang sedang login.
const referralCode = "JVLN-ALEX99";

// ========================================
// STATUS STYLES
// ========================================

const statusStyles: Record<PointStatus, string> = {
  AVAILABLE: "bg-[#C9F8E1] text-[#17684A]",
  PARTIALLY_USED: "bg-[#C6D7FF] text-[#061B3A]",
  FULLY_USED: "bg-[#E5ECF8] text-[#4D5E81]",
  EXPIRED: "bg-[#E5ECF8] text-[#4D5E81]",
};

const statusLabels: Record<PointStatus, string> = {
  AVAILABLE: "AVAILABLE",
  PARTIALLY_USED: "PARTIALLY USED",
  FULLY_USED: "FULLY USED",
  EXPIRED: "EXPIRED",
};

// ========================================
// FORMAT POINTS
// ========================================

const formatPoints = (value: number) =>
  new Intl.NumberFormat("en-US").format(value);

// ========================================
// REFERRALS PAGE
// ========================================

export default function ReferralsPage() {
  const [copied, setCopied] = useState(false);

  // ========================================
  // CALCULATE AVAILABLE POINTS
  // ========================================

  // Menghitung total poin yang masih tersedia.
  // Poin FULLY_USED dan EXPIRED tidak ikut dihitung.
  const availablePoints = pointLots
    .filter(
      (lot) =>
        lot.status === "AVAILABLE" ||
        lot.status === "PARTIALLY_USED"
    )
    .reduce(
      (total, lot) => total + lot.pointsRemaining,
      0
    );

  // ========================================
  // COPY REFERRAL CODE
  // ========================================

  const handleCopyReferralCode = async () => {
    try {
      await navigator.clipboard.writeText(referralCode);

      setCopied(true);

      window.setTimeout(() => {
        setCopied(false);
      }, 2000);
    } catch (error) {
      console.error(
        "Failed to copy referral code:",
        error
      );
    }
  };

  return (
    <div className="w-full pt-6 font-sans text-[#061B3A]">
      {/* ========================================
          TOP SECTION
      ======================================== */}

      <section className="mb-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* ========================================
            REFERRAL PROGRAM CARD
        ======================================== */}

        <div className="relative overflow-hidden rounded-[16px] border border-[#EEF2FA] bg-gradient-to-br from-white via-white to-[#F0F4FF] p-8 shadow-[0_4px_20px_rgba(6,27,58,0.035)] lg:col-span-8">
          <div className="relative z-10">
            {/* REFERRAL PROGRAM LABEL */}

            <div className="mb-2 flex items-center gap-2">
              <span className="h-[7px] w-[7px] rounded-full bg-[#FF6B1A]" />

              <span className="text-[10px] font-bold tracking-[0.5px] text-[#4D5E81]">
                REFERRAL PROGRAM
              </span>
            </div>

            {/* TITLE */}

            <h2 className="text-[23px] font-bold tracking-[-0.6px] text-[#061B3A]">
              Invite Friends &amp; Earn Points
            </h2>

            {/* DESCRIPTION */}

            <p className="mt-2 max-w-[650px] text-[14px] leading-[21px] text-[#4D5E81]">
              Earn 10,000 points for every successful
              referral. Your friend gets a discount
              coupon when registering with your code.
            </p>

            {/* ========================================
                REFERRAL CODE BAY
            ======================================== */}

            <div className="mt-7 flex flex-col gap-4 rounded-[12px] bg-[#EEF2FF] px-6 py-5 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-[10px] font-bold tracking-[0.5px] text-[#4D5E81]">
                  YOUR EXCLUSIVE CODE
                </p>

                <p className="mt-1 text-[20px] font-extrabold tracking-[0.5px] text-[#061B3A]">
                  {referralCode}
                </p>
              </div>

              {/* COPY BUTTON */}

              <button
                type="button"
                onClick={handleCopyReferralCode}
                className="inline-flex h-[38px] shrink-0 items-center justify-center gap-2 rounded-full bg-[#FF6B1A] px-6 text-[12px] font-bold text-white shadow-[0_4px_10px_rgba(255,107,26,0.16)] transition hover:bg-[#F05F0B]"
              >
                {copied ? (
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
                    <path d="m5 12 4 4L19 6" />
                  </svg>
                ) : (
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
                    <rect
                      x="8"
                      y="8"
                      width="12"
                      height="12"
                      rx="2"
                    />

                    <path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2" />
                  </svg>
                )}

                {copied
                  ? "Copied!"
                  : "Copy Referral Code"}
              </button>
            </div>
          </div>
        </div>

        {/* ========================================
            POINTS OVERVIEW CARD
        ======================================== */}

        <div className="relative min-h-[235px] overflow-hidden rounded-[16px] border border-[#EEF2FA] bg-white p-8 shadow-[0_4px_20px_rgba(6,27,58,0.035)] lg:col-span-4">
          {/* DECORATIVE CIRCLE */}

          <div className="pointer-events-none absolute -right-[65px] -top-[95px] h-[220px] w-[220px] rounded-full bg-[#FFF7F2]" />

          <div className="relative z-10">
            {/* POINTS OVERVIEW LABEL */}

            <div className="mb-5 flex items-center gap-2">
              <span className="h-[7px] w-[7px] rounded-full bg-[#FF6B1A]" />

              <span className="text-[10px] font-bold tracking-[0.5px] text-[#4D5E81]">
                POINTS OVERVIEW
              </span>
            </div>

            {/* AVAILABLE POINTS */}

            <div className="flex items-baseline gap-2">
              <span className="text-[38px] font-extrabold leading-none tracking-[-1.3px]">
                {formatPoints(availablePoints)}
              </span>

              <span className="text-[22px] font-bold text-[#FF6B1A]">
                pts
              </span>
            </div>

            <p className="mt-3 text-[14px] text-[#4D5E81]">
              Available points balance.
            </p>
          </div>
        </div>
      </section>

      {/* ========================================
          MY POINT LOTS SECTION
      ======================================== */}

      <section className="overflow-hidden rounded-[16px] border border-[#EEF2FA] bg-white p-8 shadow-[0_4px_20px_rgba(6,27,58,0.035)]">
        {/* SECTION HEADING */}

        <div className="mb-6">
          <div className="flex items-center gap-3">
            <h2 className="text-[20px] font-bold tracking-[-0.4px]">
              My Point Lots
            </h2>

            {/* RECORD COUNT */}

            <span className="rounded-full bg-[#E9EFFB] px-2 py-1 text-[10px] font-bold text-[#4D5E81]">
              {pointLots.length} Records
            </span>
          </div>

          <p className="mt-1 text-[12px] text-[#6B7897]">
            Each point credit expires 3 months after
            it is credited.
          </p>
        </div>

        {/* ========================================
            CONDITIONAL RENDERING
        ======================================== */}

        {/* Mengecek apakah pointLots kosong atau ada data */}
        {/* Jika length === 0, tampilkan Empty State */}
        {/* Jika length > 0, tampilkan tabel */}

        {pointLots.length === 0 ? (
          // ========================================
          // KONDISI 1: DATA KOSONG
          // ========================================
          // Jika belum ada point lots:
          // - Tampilkan "No Point Lots Yet"
          // - Jangan tampilkan tabel
          // - Jangan tampilkan pagination

          <div className="flex min-h-[240px] flex-col items-center justify-center px-4 text-center">
            {/* EMPTY STATE ICON */}

            <div className="mb-4 flex h-[64px] w-[64px] items-center justify-center rounded-full bg-[#EEF2FF]">
              <CircleDot
                size={26}
                strokeWidth={1.7}
                className="text-[#4D5E81]"
              />
            </div>

            {/* EMPTY STATE TITLE */}

            <h3 className="text-[16px] font-bold tracking-[-0.3px] text-[#061B3A]">
              No Point Lots Yet
            </h3>

            {/* EMPTY STATE DESCRIPTION */}

            <p className="mt-2 max-w-[380px] text-[12px] leading-[19px] text-[#6B7897]">
              You haven&apos;t earned any referral
              points yet. Invite friends using your
              referral code to start earning points.
            </p>
          </div>
        ) : (
          // ========================================
          // KONDISI 2: DATA TERSEDIA
          // ========================================
          // Jika pointLots memiliki data:
          // - Tampilkan tabel My Point Lots
          // - Tampilkan seluruh data point lots
          // - Tampilkan footer tabel

          <>
            {/* ========================================
                POINT LOTS TABLE
            ======================================== */}

            <div className="w-full overflow-x-auto">
              <table className="w-full min-w-[850px] border-collapse text-left">
                <thead>
                  <tr className="h-[48px] bg-[#EEF2FF]">
                    <th className="w-[26%] px-4 text-[10px] font-bold tracking-[0.4px] text-[#4D5E81]">
                      POINTS REMAINING
                    </th>

                    <th className="w-[19%] px-4 text-[10px] font-bold tracking-[0.4px] text-[#4D5E81]">
                      CREDITED DATE
                    </th>

                    <th className="w-[35%] px-4 text-[10px] font-bold tracking-[0.4px] text-[#4D5E81]">
                      EXPIRATION DATE
                    </th>

                    <th className="w-[20%] px-4 text-right text-[10px] font-bold tracking-[0.4px] text-[#4D5E81]">
                      STATUS
                    </th>
                  </tr>
                </thead>

                {/* TABLE BODY */}

                <tbody>
                  {pointLots.map((lot) => (
                    <tr
                      key={lot.id}
                      className="h-[74px] border-b border-[#DEE9FC]/60"
                    >
                      {/* POINTS REMAINING */}

                      <td className="px-4 py-4 align-middle">
                        <div className="text-[14px] font-bold text-[#061B3A]">
                          {formatPoints(
                            lot.pointsRemaining
                          )}{" "}
                          pts
                        </div>

                        <div className="mt-1 text-[11px] leading-[17px] text-[#6B7897]">
                          {lot.description}
                        </div>
                      </td>

                      {/* CREDITED DATE */}

                      <td className="px-4 py-4 align-middle text-[13px] text-[#4D5E81]">
                        {lot.creditedAt}
                      </td>

                      {/* EXPIRATION DATE */}

                      <td className="px-4 py-4 align-middle">
                        <div className="flex flex-wrap items-center gap-2">
                          <span
                            className={`text-[12px] font-bold ${
                              lot.expiresSoon
                                ? "text-[#C65322]"
                                : "text-[#061B3A]"
                            }`}
                          >
                            {lot.status === "FULLY_USED"
                              ? `Expires ${lot.expiresAt}`
                              : lot.status === "EXPIRED"
                                ? `Expired ${lot.expiresAt}`
                                : lot.expiresAt}
                          </span>

                          {/* EXPIRES SOON BADGE */}

                          {lot.expiresSoon && (
                            <span className="rounded-full bg-[#FFE0D2] px-2 py-1 text-[9px] font-bold text-[#A94319]">
                              EXPIRES SOON
                            </span>
                          )}
                        </div>

                        <div className="mt-1 text-[11px] leading-[17px] text-[#4D5E81]">
                          {lot.expirationNote}
                        </div>
                      </td>

                      {/* STATUS */}

                      <td className="px-4 py-4 text-right align-middle">
                        <span
                          className={`inline-flex min-h-[22px] items-center justify-center gap-1 whitespace-nowrap rounded-full px-2 py-1 text-[10px] font-bold tracking-[0.5px] ${statusStyles[lot.status]}`}
                        >
                          <span className="h-[6px] w-[6px] shrink-0 rounded-full bg-current opacity-60" />

                          {statusLabels[lot.status]}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* ========================================
                TABLE FOOTER
            ======================================== */}

            <div className="mt-5 flex min-h-[49px] items-center justify-between border-t border-[#DEE9FC]/60 pt-4">
              {/* RECORD SUMMARY */}

              <p className="text-[12px] text-[#4D5E81]">
                Showing{" "}
                <span className="font-semibold">
                  1–{pointLots.length}
                </span>{" "}
                of{" "}
                <span className="font-semibold">
                  {pointLots.length}
                </span>{" "}
                point lots
              </p>

              {/* SINGLE PAGE INDICATOR */}

              <div
                aria-label="Current page 1"
                className="flex h-[32px] w-[32px] items-center justify-center rounded-full border border-[#FF6B1A] bg-white text-[14px] font-bold text-[#061B3A]"
              >
                1
              </div>
            </div>
          </>
        )}
      </section>
    </div>
  );
}
