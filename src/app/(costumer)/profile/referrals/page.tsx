
"use client";

import { useState } from "react";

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

const pointLots: PointLot[] = [
  {
    id: "1",
    pointsRemaining: 10000,
    description: "Full balance active",
    creditedAt: "Aug 12, 2026",
    expiresAt: "Nov 12, 2026",
    expirationNote: "17 days remaining (3 months cycle)",
    status: "AVAILABLE",
    expiresSoon: true,
  },
  {
    id: "2",
    pointsRemaining: 6000,
    description: "4,000 pts used of 10,000",
    creditedAt: "Sep 03, 2026",
    expiresAt: "Dec 03, 2026",
    expirationNote: "3 months cycle",
    status: "PARTIALLY_USED",
  },
  {
    id: "3",
    pointsRemaining: 10000,
    description: "Full balance active",
    creditedAt: "Oct 18, 2026",
    expiresAt: "Jan 18, 2027",
    expirationNote: "3 months cycle",
    status: "AVAILABLE",
  },
  {
    id: "4",
    pointsRemaining: 0,
    description: "10,000 pts fully used",
    creditedAt: "Jul 01, 2026",
    expiresAt: "Oct 01, 2026",
    expirationNote: "Fully redeemed Sep 14, 2026",
    status: "FULLY_USED",
  },
  {
    id: "5",
    pointsRemaining: 0,
    description: "Unused points expired",
    creditedAt: "May 05, 2026",
    expiresAt: "Aug 05, 2026",
    expirationNote: "Expired",
    status: "EXPIRED",
  },
];

const referralCode = "JVLN-ALEX99";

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

const formatPoints = (value: number) =>
  new Intl.NumberFormat("en-US").format(value);

export default function ReferralsPage() {
  const [copied, setCopied] = useState(false);

  const availablePoints = pointLots
    .filter(
      (lot) =>
        lot.status === "AVAILABLE" ||
        lot.status === "PARTIALLY_USED"
    )
    .reduce((total, lot) => total + lot.pointsRemaining, 0);

  const handleCopyReferralCode = async () => {
    try {
      await navigator.clipboard.writeText(referralCode);
      setCopied(true);

      window.setTimeout(() => {
        setCopied(false);
      }, 2000);
    } catch (error) {
      console.error("Failed to copy referral code:", error);
    }
  };

  return (
    <div className="w-full pt-6 font-sans text-[#061B3A]">
      {/* TOP SECTION */}
      <section className="mb-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* REFERRAL PROGRAM CARD */}
        <div className="relative overflow-hidden rounded-[16px] border border-[#EEF2FA] bg-gradient-to-br from-white via-white to-[#F0F4FF] p-8 shadow-[0_4px_20px_rgba(6,27,58,0.035)] lg:col-span-8">
          <div className="relative z-10">
            <div className="mb-2 flex items-center gap-2">
              <span className="h-[7px] w-[7px] rounded-full bg-[#FF6B1A]" />

              <span className="text-[10px] font-bold tracking-[0.5px] text-[#4D5E81]">
                REFERRAL PROGRAM
              </span>
            </div>

            <h2 className="text-[23px] font-bold tracking-[-0.6px] text-[#061B3A]">
              Invite Friends &amp; Earn Points
            </h2>

            <p className="mt-2 max-w-[650px] text-[14px] leading-[21px] text-[#4D5E81]">
              Earn 10,000 points for every successful referral. Your
              friend gets a discount coupon when registering with
              your code.
            </p>

            {/* REFERRAL CODE BAY */}
            <div className="mt-7 flex flex-col gap-4 rounded-[12px] bg-[#EEF2FF] px-6 py-5 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-[10px] font-bold tracking-[0.5px] text-[#4D5E81]">
                  YOUR EXCLUSIVE CODE
                </p>

                <p className="mt-1 text-[20px] font-extrabold tracking-[0.5px] text-[#061B3A]">
                  {referralCode}
                </p>
              </div>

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

                {copied ? "Copied!" : "Copy Referral Code"}
              </button>
            </div>
          </div>
        </div>

        {/* POINTS OVERVIEW CARD */}
        <div className="relative min-h-[235px] overflow-hidden rounded-[16px] border border-[#EEF2FA] bg-white p-8 shadow-[0_4px_20px_rgba(6,27,58,0.035)] lg:col-span-4">
          {/* DECORATIVE CIRCLE */}
          <div className="pointer-events-none absolute -right-[65px] -top-[95px] h-[220px] w-[220px] rounded-full bg-[#FFF7F2]" />

          <div className="relative z-10">
            <div className="mb-5 flex items-center gap-2">
              <span className="h-[7px] w-[7px] rounded-full bg-[#FF6B1A]" />

              <span className="text-[10px] font-bold tracking-[0.5px] text-[#4D5E81]">
                POINTS OVERVIEW
              </span>
            </div>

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

      {/* MY POINT LOTS */}
      <section className="overflow-hidden rounded-[16px] border border-[#EEF2FA] bg-white p-8 shadow-[0_4px_20px_rgba(6,27,58,0.035)]">
        {/* SECTION HEADING */}
        <div className="mb-6">
          <div className="flex items-center gap-3">
            <h2 className="text-[20px] font-bold tracking-[-0.4px]">
              My Point Lots
            </h2>

            <span className="rounded-full bg-[#E9EFFB] px-2 py-1 text-[10px] font-bold text-[#4D5E81]">
              {pointLots.length} Records
            </span>
          </div>

          <p className="mt-1 text-[12px] text-[#6B7897]">
            Each point credit expires 3 months after it is credited.
          </p>
        </div>

        {/* TABLE */}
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

            <tbody>
              {pointLots.map((lot) => (
                <tr
                  key={lot.id}
                  className="h-[74px] border-b border-[#DEE9FC]/60"
                >
                  {/* POINTS REMAINING */}
                  <td className="px-4 py-4 align-middle">
                    <div className="text-[14px] font-bold text-[#061B3A]">
                      {formatPoints(lot.pointsRemaining)} pts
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
                      className={`inline-flex min-h-[22px] items-center justify-center gap-1 rounded-full px-2 py-1 text-[10px] font-bold tracking-[0.5px] whitespace-nowrap ${statusStyles[lot.status]}`}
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

        {/* TABLE FOOTER */}
        <div className="mt-5 flex min-h-[49px] items-center justify-between border-t border-[#DEE9FC]/60 pt-4">
          <p className="text-[12px] text-[#4D5E81]">
            Showing <span className="font-semibold">1–5</span> of{" "}
            <span className="font-semibold">
              {pointLots.length}
            </span>{" "}
            point lots
          </p>

          <div
            aria-label="Current page 1"
            className="flex h-[32px] w-[32px] items-center justify-center rounded-full border border-[#FF6B1A] bg-white text-[14px] font-bold text-[#061B3A]"
          >
            1
          </div>
        </div>
      </section>
    </div>
  );
}
