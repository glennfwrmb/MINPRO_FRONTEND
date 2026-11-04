'use client';

import { useState } from 'react';

export default function CustomerReferralsPage() {
  // POINT LOTS - NANTI DIAMBIL DARI BACKEND
  const pointLots: {
    id: string;
    pointsRemaining: number;
    creditedAt: string;
    expiresAt: string;
  }[] = [];

  // PAGINATION
  const [page, setPage] = useState(1);
  const totalPages = Math.max(1, Math.ceil(pointLots.length / 5));
  const displayedPointLots = pointLots.slice((page - 1) * 5, page * 5);

  // REFERRAL CODE - NANTI DIAMBIL DARI BACKEND
  const referralCode = '';
  // COPY REFERRAL CODE
  const handleCopyReferralCode = async () => {
    if (!referralCode) return;
    await navigator.clipboard.writeText(referralCode);
    alert('Referral code copied to clipboard.');
  };

  return (
    /* MAIN CONTENT - REFERRALS & POINTS */
    <div className="flex flex-col items-start w-full h-fit gap-y-8">
      {/* TOP SECTION - REFERRAL PROGRAM + POINTS OVERVIEW */}
      <div className="flex flex-row items-stretch w-full h-fit gap-x-4">
        {/* REFERRAL PROGRAM CARD */}
        <div className="flex flex-col items-start flex-2 min-w-0 h-fit gap-y-5 px-8 py-8 rounded-xl bg-white border border-[#EFF4FF] shadow-[0px_4px_16px_-2px_#061B3A0A]">
          {/* REFERRAL PROGRAM INFORMATION */}
          <div className="flex flex-col items-start w-full h-fit gap-y-2">
            {/* LABEL - REFERRAL PROGRAM */}
            <div className="flex flex-row items-center justify-start w-fit h-fit gap-x-1">
              {/* ORANGE INDICATOR */}
              <span className="w-2 h-2 rounded-full bg-[#FF6B1A]" />

              {/* TEXT */}
              <span className="font-sans font-medium text-[10px] leading-4 tracking-[0.3px] text-[#52688C]">
                REFERRAL PROGRAM
              </span>
            </div>

            {/* HEADING */}
            <h2 className="font-sans font-bold text-xl leading-7 tracking-[-0.4px] text-[#061B3A]">
              Invite Friends &amp; Earn Points
            </h2>

            {/* DESCRIPTION */}
            <p className="w-full h-fit font-sans font-normal text-sm leading-5 text-[#52688C]">
              Earn 10,000 points for every successful referral. Your friend gets
              a discount coupon when registering with your code.
            </p>
          </div>

          {/* REFERRAL CODE CONTAINER */}
          <div className="flex flex-row items-center justify-between w-full h-fit gap-x-4 px-5 py-5 rounded-lg bg-[#EFF4FF]">
            {/* REFERRAL CODE INFORMATION */}
            <div className="flex flex-col items-start w-fit h-fit gap-y-1">
              {/* LABEL */}
              <span className="font-sans font-semibold text-[10px] leading-4 tracking-[0.2px] text-[#52688C]">
                YOUR EXCLUSIVE CODE
              </span>

              {/* REFERRAL CODE */}
              <span className="font-sans font-bold text-base leading-6 tracking-[0.5px] text-[#061B3A]">
                {referralCode}
              </span>
            </div>

            {/* BUTTON - COPY REFERRAL CODE */}
            <button
              type="button"
              onClick={handleCopyReferralCode}
              disabled={!referralCode}
              className="flex flex-row items-center justify-center w-fit h-9 gap-x-2 px-4 rounded-full bg-[#FF6B1A] shadow-[0px_2px_4px_0px_#061B3A14] cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {/* ICON - COPY */}
              <img src="/copy.svg" alt="" className="w-3.5 h-3.5 shrink-0" />

              {/* TEXT */}
              <span className="font-sans font-semibold text-xs leading-4 text-white whitespace-nowrap">
                Copy Referral Code
              </span>
            </button>
          </div>
        </div>

        {/* POINTS OVERVIEW CARD */}
        <div className="flex flex-col items-start flex-1 min-w-0 h-auto gap-y-4 px-8 py-8 rounded-xl bg-white border border-[#EFF4FF] shadow-[0px_4px_16px_-2px_#061B3A0A]">
          {/* LABEL - POINTS OVERVIEW */}
          <div className="flex flex-row items-center justify-start w-fit h-fit gap-x-1">
            {/* ORANGE INDICATOR */}
            <span className="w-2 h-2 rounded-full bg-[#FF6B1A]" />

            {/* TEXT */}
            <span className="font-sans font-medium text-[10px] leading-4 tracking-[0.3px] text-[#52688C]">
              POINTS OVERVIEW
            </span>
          </div>

          {/* POINTS INFORMATION */}
          <div className="flex flex-col items-start w-full h-fit gap-y-1">
            {/* TOTAL POINTS */}
            <div className="flex flex-row items-baseline justify-start w-fit h-fit gap-x-1">
              {/* POINTS VALUE */}
              <span className="font-sans font-bold text-[30px] leading-9 tracking-[-0.8px] text-[#061B3A]">
                -
              </span>

              {/* POINTS UNIT */}
              <span className="font-sans font-semibold text-xl leading-7 text-[#FF6B1A]">
                pts
              </span>
            </div>

            {/* DESCRIPTION */}
            <p className="font-sans font-normal text-sm leading-5 text-[#52688C]">
              Available points balance.
            </p>
          </div>
        </div>
      </div>

      {/* SECTION - MY POINT LOTS */}
      <div className="flex flex-col items-start w-full h-fit gap-y-6 px-8 py-8 rounded-xl bg-white border border-[#EFF4FF] shadow-[0px_4px_16px_-2px_#061B3A0A]">
        {/* SECTION HEADING */}
        <div className="flex flex-col items-start w-full h-fit gap-y-1">
          {/* TITLE + RECORDS BADGE */}
          <div className="flex flex-row items-center justify-start w-fit h-fit gap-x-2">
            {/* HEADING */}
            <h2 className="font-sans font-bold text-lg leading-6 tracking-[-0.3px] text-[#061B3A]">My Point Lots</h2>

            {/* RECORDS BADGE */}
            <div className="flex flex-row items-center justify-center w-fit h-5 px-2 rounded-full bg-[#EFF4FF]">
              <span className="font-sans font-semibold text-[10px] leading-4 text-[#061B3A]">
                {pointLots.length} Records
              </span>
            </div>
          </div>

          {/* DESCRIPTION */}
          <p className="font-sans font-normal text-xs leading-4 text-[#52688C]">
            Each point credit expires 3 months after it is credited.
          </p>
        </div>

        {/* POINT LOTS CONTENT */}
        {pointLots.length > 0 ? (
          <div className="flex flex-col items-start w-full h-fit gap-y-5">
            {/* TABLE */}
            <table className="w-full border-collapse table-fixed">
              {/* TABLE HEADER */}
              <thead className="bg-[#EFF4FF]">
                <tr className="h-11">
                  {/* COLUMN - POINTS REMAINING */}
                  <th className="w-[35%] px-4 py-3 text-left rounded-l-lg">
                    <span className="font-sans font-semibold text-[10px] leading-4 tracking-[0.3px] text-[#52688C]">
                      POINTS REMAINING
                    </span>
                  </th>

                  {/* COLUMN - CREDITED DATE */}
                  <th className="w-[30%] px-4 py-3 text-left">
                    <span className="font-sans font-semibold text-[10px] leading-4 tracking-[0.3px] text-[#52688C]">
                      CREDITED DATE
                    </span>
                  </th>

                  {/* COLUMN - EXPIRATION DATE */}
                  <th className="w-[35%] px-4 py-3 text-left rounded-r-lg">
                    <span className="font-sans font-semibold text-[10px] leading-4 tracking-[0.3px] text-[#52688C]">
                      EXPIRATION DATE
                    </span>
                  </th>
                </tr>
              </thead>

              {/* TABLE BODY */}
              <tbody>
                {displayedPointLots.map((pointLot) => (
                  <tr
                    key={pointLot.id}
                    className="h-14 border-b border-[#EFF4FF]"
                  >
                    {/* DATA - POINTS REMAINING */}
                    <td className="px-4 py-3">
                      <span className="font-sans font-semibold text-sm leading-5 text-[#061B3A]">
                        {pointLot.pointsRemaining.toLocaleString('en-US')} pts
                      </span>
                    </td>

                    {/* DATA - CREDITED DATE */}
                    <td className="px-4 py-3">
                      <span className="font-sans font-normal text-sm leading-5 text-[#52688C]">
                        {pointLot.creditedAt}
                      </span>
                    </td>

                    {/* DATA - EXPIRATION DATE */}
                    <td className="px-4 py-3">
                      <span className="font-sans font-normal text-sm leading-5 text-[#52688C]">
                        {pointLot.expiresAt}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {/* PAGINATION */}
            <div className="flex flex-row items-center justify-between w-full h-fit pt-1">
              {/* RECORD COUNT */}
              <span className="font-sans font-normal text-xs leading-4 text-[#52688C]">
                Showing {(page - 1) * 5 + 1}-
                {Math.min(page * 5, pointLots.length)} of {pointLots.length}{' '}
                point lots
              </span>

              {/* PAGINATION BUTTONS */}
              <div className="flex flex-row items-center justify-end w-fit h-fit gap-x-2">
                {/* BUTTON - PREVIOUS */}
                <button
                  type="button"
                  disabled={page === 1}
                  onClick={() => setPage(page - 1)}
                  className="flex flex-row items-center justify-center w-fit h-8 gap-x-1 px-3 rounded-lg bg-white border border-[#EFF4FF] text-[#061B3A] disabled:text-[#A6B2C8] disabled:cursor-not-allowed cursor-pointer"
                >
                  <span className="font-sans font-medium text-xs leading-4">
                    Previous
                  </span>
                </button>

                {/* BUTTON - NEXT */}
                <button
                  type="button"
                  disabled={page === totalPages}
                  onClick={() => setPage(page + 1)}
                  className="flex flex-row items-center justify-center w-fit h-8 gap-x-1 px-3 rounded-lg bg-white border border-[#EFF4FF] text-[#061B3A] disabled:text-[#A6B2C8] disabled:cursor-not-allowed cursor-pointer"
                >
                  <span className="font-sans font-medium text-xs leading-4">
                    Next
                  </span>
                </button>
              </div>
            </div>
          </div>
        ) : (
          /* EMPTY STATE - NO POINT LOTS */
          <div className="flex flex-col items-center justify-center w-full h-64 gap-y-3">
            {/* ICON BACKGROUND */}
            <div className="flex flex-row items-center justify-center w-16 h-16 rounded-full bg-[#EFF4FF]">
              {/* ICON - COINS */}
              <img src="/coins.svg" alt="Coins" className="w-7 h-7 shrink-0" />
            </div>

            {/* HEADING */}
            <h3 className="font-sans font-bold text-lg leading-6 text-[#061B3A]">
              No Point Lots Yet
            </h3>

            {/* DESCRIPTION */}
            <p className="max-w-md font-sans font-normal text-sm leading-5 text-center text-[#52688C]">
              You haven&apos;t earned any referral points yet. Invite friends
              using your referral code to start earning points.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
