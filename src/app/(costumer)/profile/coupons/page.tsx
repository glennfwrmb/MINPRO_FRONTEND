'use client';

export default function CustomerCouponsPage() {
  const coupons: {
    id: string;
    code: string;
    discountPercentage: number;
    startAt: string;
    endAt: string;
    quota: number;
    remainingUses: number;
    isActive: boolean;
  }[] = [];

  // COPY COUPON CODE
  const handleCopyCoupon = async (code: string) => {
    await navigator.clipboard.writeText(code);
    alert('Coupon code copied to clipboard.');
  };

  return (
    /* MAIN CONTENT - COUPONS & REWARDS */
    <div className="flex flex-col items-start w-full h-fit gap-y-6">
      {/* SECTION - SYSTEM REWARD COUPONS */}
      <section className="flex flex-col items-start w-full h-fit gap-y-6">
        {/* SECTION HEADING */}
        <div className="flex flex-row items-center justify-between w-full h-fit gap-x-4 pb-4 border-b border-[#D9E3F6]">
          {/* HEADING INFORMATION */}
          <div className="flex flex-col items-start w-fit h-fit gap-y-1">
            {/* TITLE + BADGE */}
            <div className="flex flex-row items-center w-fit h-fit gap-x-2">
              <h2 className="font-sans font-bold text-xl leading-7 tracking-[-0.4px] text-[#061B3A]">
                System Reward Coupons
              </h2>

              <span className="px-2 py-1 rounded-full bg-[#DDF7EB] font-sans font-semibold text-[9px] leading-3 text-[#07845C] whitespace-nowrap">
                VALID FOR ALL EVENTS
              </span>
            </div>

            {/* DESCRIPTION */}
            <p className="font-sans font-normal text-sm leading-5 text-[#52688C]">
              Receive a discount coupon when you register using a valid referral
              code. Valid for 3 months.
            </p>
          </div>

          {/* ACTIVE COUPON BADGE */}
          <div className="flex flex-row items-center justify-center w-fit h-7 gap-x-2 px-4 rounded-full bg-[#EFF4FF]">
            <span className="font-sans font-semibold text-xs leading-4 text-[#061B3A] whitespace-nowrap">
              {coupons.length} Coupons
            </span>
          </div>
        </div>

        {/* COUPON CONTENT */}
        {coupons.length > 0 ? (
          <div className="flex flex-row flex-wrap items-start w-full h-fit gap-4">
            {coupons.map((coupon) => (
              /* COUPON CARD */
              <div
                key={coupon.id}
                className="flex flex-col w-100 max-w-full h-fit overflow-hidden rounded-xl bg-white border border-[#EFF4FF] shadow-[0px_4px_12px_0px_#061B3A0A]"
              >
                {/* ORANGE COUPON HEADER */}
                <div className="flex flex-row items-center justify-between w-full h-28 px-6 bg-[#FF6B1A]">
                  {/* DISCOUNT INFORMATION */}
                  <div className="flex flex-col items-start gap-y-1">
                    <span className="font-sans font-bold text-[40px] leading-10 tracking-[-1px] text-white">
                      {coupon.discountPercentage}%
                    </span>

                    <span className="font-sans font-semibold text-xs leading-4 text-white">
                      DISCOUNT OFF
                    </span>
                  </div>

                  {/* COUPON STATUS */}
                  <span className="px-3 py-1 rounded-full bg-white font-sans font-semibold text-[10px] leading-4 text-[#061B3A]">
                    {coupon.isActive ? 'ACTIVE' : 'INACTIVE'}
                  </span>
                </div>

                {/* COUPON BODY */}
                <div className="flex flex-col items-start w-full h-fit gap-y-4 px-6 py-6">
                  {/* COUPON INFORMATION */}
                  <div className="flex flex-col items-start w-full h-fit gap-y-1">
                    <h3 className="font-sans font-bold text-lg leading-6 text-[#061B3A]">
                      Referral Reward
                    </h3>

                    <p className="font-sans font-normal text-xs leading-4 text-[#52688C]">
                      Received by using a referral code during registration
                    </p>
                  </div>

                  {/* COUPON CODE CONTAINER */}
                  <div className="flex flex-row items-center justify-between w-full h-fit gap-x-3 px-4 py-3 rounded-lg bg-[#EFF4FF]">
                    {/* COUPON CODE */}
                    <div className="flex flex-col items-start min-w-0 h-fit gap-y-1">
                      <span className="font-sans font-medium text-[10px] leading-4 text-[#52688C]">
                        COUPON CODE
                      </span>

                      <span className="font-sans font-bold text-base leading-5 text-[#061B3A] break-all">
                        {coupon.code}
                      </span>
                    </div>

                    {/* COPY BUTTON */}
                    <button
                      type="button"
                      onClick={() => handleCopyCoupon(coupon.code)}
                      className="flex flex-row items-center justify-center shrink-0 w-fit h-9 gap-x-2 px-4 rounded-full bg-[#061B3A] cursor-pointer"
                    >
                      <span className="font-sans font-semibold text-xs leading-4 text-white">
                        Copy
                      </span>
                    </button>
                  </div>

                  {/* COUPON FOOTER */}
                  <div className="flex flex-row items-start justify-between w-full h-fit gap-x-3 pt-3 border-t border-[#EFF4FF]">
                    {/* VALIDITY PERIOD */}
                    <div className="flex flex-col items-start gap-y-1">
                      <span className="font-sans font-normal text-[10px] leading-4 text-[#52688C]">
                        Validity Period
                      </span>

                      <span className="font-sans font-semibold text-xs leading-4 text-[#061B3A]">
                        {coupon.startAt} – {coupon.endAt}
                      </span>
                    </div>

                    {/* REMAINING USES */}
                    <div className="flex flex-col items-end gap-y-1">
                      <span className="font-sans font-normal text-[10px] leading-4 text-[#52688C]">
                        Remaining
                      </span>

                      <span className="font-sans font-semibold text-xs leading-4 text-[#FF6B1A]">
                        {coupon.remainingUses}/{coupon.quota} Use
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          /* EMPTY STATE - NO REWARD COUPONS */
          <div className="flex flex-col items-center justify-center w-full h-64 gap-y-3">
            {/* ICON BACKGROUND */}
            <div className="flex flex-row items-center justify-center w-16 h-16 rounded-full bg-[#EFF4FF] border border-[#DEE9FC]">
              <span className="font-sans font-bold text-2xl text-[#52688C]">
                %
              </span>
            </div>

            {/* HEADING */}
            <h3 className="font-sans font-bold text-xl leading-7 text-[#061B3A]">
              No Reward Coupons Yet
            </h3>

            {/* DESCRIPTION */}
            <p className="font-sans font-normal text-sm leading-5 text-center text-[#52688C]">
              You don&apos;t have any reward coupons yet.
            </p>
          </div>
        )}
      </section>
    </div>
  );
}
