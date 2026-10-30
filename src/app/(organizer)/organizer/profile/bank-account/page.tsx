'use client';

import { useState } from 'react';
import { Landmark, Wallet } from 'lucide-react';
import BankAccountConfirmation, {
  type BankAccount,
} from './BankAccountConfirmation';

export default function OrganizerBankAccountPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [accounts, setAccounts] = useState<BankAccount[]>([]);

  const handleAddBankAccount = () => {
    setIsModalOpen(true);
  };

  const handleSaveBankAccount = (account: BankAccount) => {
    setAccounts((prev) => [...prev, account]);
    setIsModalOpen(false);
  };
  return (
    <main className="w-full">
      {/* =========================================
          SAVED BANK ACCOUNTS HEADER
          ========================================= */}
      <section className="flex w-full items-center gap-3 rounded-xl bg-white px-6 py-5">
        {/* Header icon */}
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[#DCE9FF]">
          <Wallet size={20} strokeWidth={2} color="#131B2E" />
        </div>

        {/* Header text */}
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <h2 className="text-base font-bold text-[#0B1C30]">
              Saved Bank Accounts
            </h2>

            <span className="rounded-full bg-[#EFF4FF] px-2 py-0.5 text-xs font-semibold text-[#4D5E81]">
              0 accounts
            </span>
          </div>

          <p className="mt-1 text-xs font-normal text-[#45464D]">
            Manage the bank accounts used to receive customer payments for your
            events.
          </p>
        </div>
      </section>

      {/* =========================================
          BANK ACCOUNT EMPTY STATE
          ========================================= */}
      <section className="relative mt-4 flex w-full justify-center overflow-hidden py-6">
        {/* Orange decorative glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute h-64 w-64 rounded-full blur-[128px]"
          style={{
            left: '-96px',
            top: '197.5px',
            backgroundColor: 'rgba(255, 219, 202, 0.3)',
          }}
        />

        {/* Blue decorative glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute h-64 w-64 rounded-full blur-[128px]"
          style={{
            right: '-96px',
            top: '-96px',
            backgroundColor: 'rgba(220, 233, 255, 0.6)',
          }}
        />

        {/* Main empty state card */}
        <div className="relative z-10 flex w-full max-w-[576px] flex-col items-center rounded-xl bg-white px-8 py-9 text-center">
          {/* Bank icon container */}
          <div className="relative mb-6 flex h-20 w-20 shrink-0 items-center justify-center">
            {/* Blue background */}
            <div
              className="flex h-20 w-20 items-center justify-center rounded-2xl"
              style={{
                backgroundColor: '#DCE9FF',
                boxShadow: 'inset 0 2px 4px 0 rgba(0, 0, 0, 0.05)',
              }}
            >
              <Landmark size={30} strokeWidth={2} color="#131B2E" />
            </div>

            {/* Orange warning badge */}
            <div
              className="absolute -bottom-2 -right-2 flex h-8 w-8 items-center justify-center rounded-full"
              style={{
                backgroundColor: '#FD761A',
                boxShadow:
                  '0 4px 6px -1px rgba(0,0,0,0.1), 0 2px 4px -2px rgba(0,0,0,0.1)',
              }}
            >
              <span className="text-xs font-bold leading-none text-white">
                !
              </span>
            </div>
          </div>

          {/* Empty state heading */}
          <h3
            className="pb-2 text-center font-bold"
            style={{
              fontFamily: 'Plus Jakarta Sans, sans-serif',
              fontSize: '20px',
              lineHeight: '28px',
              letterSpacing: '-0.2px',
              color: '#0B1C30',
            }}
          >
            No Bank Account Added Yet
          </h3>

          {/* Empty state description */}
          <p
            className="w-full max-w-[446.92px] text-center font-normal"
            style={{
              fontFamily: 'Plus Jakarta Sans, sans-serif',
              fontSize: '14px',
              lineHeight: '22.8px',
              letterSpacing: '0px',
              color: '#45464D',
            }}
          >
            You haven&apos;t added a bank account yet. Add one to receive
            customer payments for your events.
          </p>

          {/* Add Bank Account button */}
          <button
            type="button"
            onClick={handleAddBankAccount}
            className="mt-6 cursor-pointer rounded-md bg-[#131B2E] px-6 py-3 text-sm font-medium text-white shadow-md transition-colors duration-200 hover:bg-[#24314A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FD761A]"
          >
            Add Bank Account
          </button>
        </div>
      </section>
      {isModalOpen && (
        <BankAccountConfirmation
          onClose={() => setIsModalOpen(false)}
          onSave={handleSaveBankAccount}
        />
      )}
    </main>
  );
}
