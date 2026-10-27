
"use client";

import { useState } from "react";

type Coupon = {
  discount: number;
  code: string;
  title: string;
  description: string;
  status: string;
  validFrom: string;
  validUntil: string;
  remainingUses: number;
  totalUses: number;
};

export default function CouponsPage() {
  const [copied, setCopied] = useState(false);

  // DATA SEMENTARA UNTUK MENCOBA TAMPILAN FIGMA
  const coupons: Coupon[] = [
    {
      discount: 10,
      code: "REFERRAL-WELCOME10",
      title: "Referral Reward",
      description:
        "Received by using a referral code during registration",
      status: "ACTIVE",
      validFrom: "Oct 01, 2026",
      validUntil: "Jan 01, 2027",
      remainingUses: 1,
      totalUses: 1,
    },
  ];

  // Untuk mencoba Empty State, ubah menjadi:
  // const coupons: Coupon[] = [];

  const activeCoupons = coupons.filter(
    (coupon) => coupon.status === "ACTIVE"
  );

  const handleCopy = async (code: string) => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);

      window.setTimeout(() => {
        setCopied(false);
      }, 2000);
    } catch (error) {
      console.error("Failed to copy coupon code:", error);
    }
  };

  return (
    <>
      {/* SECTION 1: SYSTEM REWARD COUPONS */}
      <section>
        {/* SECTION HEADER */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#D9E3F6] pb-4">
          <div>
            <div className="flex flex-wrap items-center gap-3">
              <h2 className="text-[24px] font-extrabold tracking-[-0.5px] text-[#061B3A]">
                System Reward Coupons
              </h2>

              <span className="rounded-full bg-[#DCFCE7] px-2.5 py-1 text-[10px] font-bold text-[#15803D]">
                VALID FOR ALL EVENTS
              </span>
            </div>

            <p className="mt-1 text-[13px] leading-[20px] text-[#4D5E81]">
              Receive a 10% discount coupon when you register using
              a valid referral code. Valid for 3 months.
            </p>
          </div>

          <div className="flex items-center gap-2 rounded-full bg-[#E7EEFF] px-4 py-2">
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
            >
              <rect
                x="4"
                y="7"
                width="16"
                height="13"
                rx="2"
                stroke="#EA580C"
                strokeWidth="2"
              />
              <path
                d="M8 7V5M16 7V5M4 11H20"
                stroke="#EA580C"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>

            <span className="text-[12px] font-bold text-[#061B3A]">
              {activeCoupons.length} Active Coupon
              {activeCoupons.length !== 1 ? "s" : ""}
            </span>
          </div>
        </div>

        {/* COUPON LIST OR EMPTY STATE */}
        {coupons.length > 0 ? (
          <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {coupons.map((coupon) => (
              <article
                key={coupon.code}
                className="w-full max-w-[370px] overflow-hidden rounded-[12px] border border-[#E7EEFF] bg-white shadow-[0_4px_16px_rgba(6,27,58,0.06)]"
              >
                {/* DISCOUNT HEADER */}
                <div className="flex min-h-[112px] items-center justify-between bg-[#FF5C0A] px-6 py-5">
                  <div>
                    <p className="text-[48px] font-extrabold leading-[52px] tracking-[-2px] text-white">
                      {coupon.discount}%
                    </p>

                    <p className="text-[12px] font-semibold tracking-[0.5px] text-white">
                      DISCOUNT OFF
                    </p>
                  </div>

                  <div className="flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 shadow-[0_1px_2px_rgba(0,0,0,0.05)]">
                    <span className="h-[7px] w-[7px] rounded-full bg-[#22C55E]" />

                    <span className="text-[10px] font-bold text-[#061B3A]">
                      {coupon.status}
                    </span>
                  </div>
                </div>

                {/* COUPON BODY */}
                <div className="p-6">
                  {/* COUPON TITLE */}
                  <div className="mb-4">
                    <h3 className="text-[20px] font-extrabold leading-[28px] text-[#061B3A]">
                      {coupon.title}
                    </h3>

                    <p className="mt-1 text-[12px] leading-[18px] text-[#4D5E81]">
                      {coupon.description}
                    </p>
                  </div>

                  {/* COUPON CODE BOX */}
                  <div className="flex items-center justify-between gap-3 rounded-[10px] bg-[#EDF2FF] p-4">
                    <div className="min-w-0 flex-1">
                      <p className="mb-1 text-[10px] font-medium tracking-[0.5px] text-[#4D5E81]">
                        COUPON CODE
                      </p>

                      <p className="break-words text-[20px] font-extrabold leading-[28px] tracking-[1px] text-[#061B3A]">
                        {coupon.code}
                      </p>
                    </div>

                    {/* COPY BUTTON */}
                    <button
                      type="button"
                      onClick={() => handleCopy(coupon.code)}
                      className="flex h-[40px] shrink-0 items-center justify-center gap-[6px] rounded-[9999px] bg-[#061B3A] px-[16px] text-white shadow-[0_1px_2px_rgba(0,0,0,0.05)] transition-opacity hover:opacity-90"
                    >
                      <svg
                        width="12"
                        height="14"
                        viewBox="0 0 24 24"
                        fill="none"
                        aria-hidden="true"
                      >
                        <rect
                          x="8"
                          y="8"
                          width="11"
                          height="13"
                          rx="2"
                          stroke="white"
                          strokeWidth="2"
                        />
                        <path
                          d="M16 8V5C16 3.9 15.1 3 14 3H6C4.9 3 4 3.9 4 5V15C4 16.1 4.9 17 6 17H8"
                          stroke="white"
                          strokeWidth="2"
                        />
                      </svg>

                      <span className="text-[12px] font-bold leading-[16px] tracking-[0.24px]">
                        {copied ? "Copied!" : "Copy"}
                      </span>
                    </button>
                  </div>

                  {/* VALIDITY AND REMAINING */}
                  <div className="mt-4 flex gap-[8px] border-t border-[#D9E3F6] pt-[4px]">
                    {/* LEFT: VALIDITY PERIOD */}
                    <div className="min-w-0 flex-1">
                      <p className="text-[10px] font-medium leading-[14px] tracking-[0.5px] text-[#4D5E81]">
                        Validity Period
                      </p>

                      <div className="pt-[2px]">
                        <p className="text-[12px] font-semibold leading-[16px] tracking-[0.24px] text-[#061B3A]">
                          {coupon.validFrom} – {coupon.validUntil}
                        </p>
                      </div>
                    </div>

                    {/* RIGHT: REMAINING */}
                    <div className="min-w-0 flex-1 text-right">
                      <p className="text-[10px] font-medium leading-[14px] tracking-[0.5px] text-[#4D5E81]">
                        Remaining
                      </p>

                      <div className="pt-[2px]">
                        <p className="text-[12px] font-bold leading-[16px] tracking-[0.24px] text-[#EA580C]">
                          {coupon.remainingUses} / {coupon.totalUses} Use
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        ) : (
          /* EMPTY STATE - SESUAI REFERENSI FIGMA */
          <div className="mt-6 flex min-h-[273px] w-full items-center justify-center">
            <div className="flex min-h-[273px] w-full max-w-[576px] flex-col items-center justify-center rounded-[12px] border border-[#D9E3F6]/50 bg-white px-[64px] py-[24px] text-center shadow-[0_2px_8px_rgba(6,27,58,0.03)]">
              {/* TICKET ICON CONTAINER */}
              <div className="flex h-[64px] w-[64px] items-center justify-center rounded-full border border-[#DEE9FC] bg-[#EFF4FF]">
                <svg
                  width="27"
                  height="22"
                  viewBox="0 0 30 24"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M3 4H27V9C24.5 9 23 10.5 23 12S24.5 15 27 15V20H3V15C5.5 15 7 13.5 7 12S5.5 9 3 9V4Z"
                    stroke="#4D5E81"
                    strokeWidth="1.8"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M15 5V7M15 10V12M15 15V17M15 19V20"
                    stroke="#4D5E81"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                  />
                </svg>
              </div>

              {/* EMPTY STATE TITLE */}
              <h3 className="mt-4 text-[20px] font-bold leading-[28px] text-[#061B3A]">
                No Reward Coupons Yet
              </h3>

              {/* EMPTY STATE DESCRIPTION */}
              <p className="mt-2 text-[14px] leading-[22.8px] text-[#4D5E81]">
                You don&apos;t have any reward coupons yet.
              </p>
            </div>
          </div>
        )}
      </section>
    </>
  );
}
