
"use client";

import { useState, type FormEvent } from "react";
import { Landmark, Save, X } from "lucide-react";

export type BankAccount = {
  id: string;
  bankName: string;
  accountNumber: string;
  accountHolder: string;
  isActive: boolean;
};

type BankAccountConfirmationProps = {
  onClose: () => void;
  onSave: (account: BankAccount) => void;
};

const banks = [
  "BCA",
  "Mandiri",
  "BNI",
  "BRI",
  "CIMB Niaga",
  "Permata",
  "Danamon",
  "Other Bank",
];

export default function BankAccountConfirmation({
  onClose,
  onSave,
}: BankAccountConfirmationProps) {
  const [bankName, setBankName] = useState("");
  const [accountNumber, setAccountNumber] = useState("");
  const [accountHolder, setAccountHolder] = useState("");
  const [isActive, setIsActive] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!bankName || !accountNumber.trim() || !accountHolder.trim()) {
      return;
    }

    onSave({
      id: crypto.randomUUID(),
      bankName,
      accountNumber,
      accountHolder: accountHolder.trim(),
      isActive,
    });
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#061B3A]/45 px-4">
      <div className="w-full max-w-[620px] overflow-hidden rounded-xl border-t-[5px] border-[#F59E0B] bg-white shadow-xl">
        <div className="p-8">
          <div className="mb-6 flex items-start justify-between gap-4">
            <div className="flex items-start gap-3">
              <div className="rounded-lg bg-[#EFF4FF] p-2 text-[#3159A7]">
                <Landmark size={20} />
              </div>

              <div>
                <h2 className="font-['Plus_Jakarta_Sans'] text-lg font-bold text-[#061B3A]">
                  Bank Account Information
                </h2>
                <p className="mt-1 text-sm leading-5 text-[#94A3B8]">
                  Add your organization's bank account for receiving
                  customer ticket payments.
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close"
              className="cursor-pointer text-[#94A3B8] hover:text-[#061B3A]"
            >
              <X size={18} />
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label
                htmlFor="bankName"
                className="mb-2 block text-sm font-semibold text-[#1E293B]"
              >
                Bank Name <span className="text-red-500">*</span>
              </label>

              <select
                id="bankName"
                required
                value={bankName}
                onChange={(event) => setBankName(event.target.value)}
                className="h-[46px] w-full rounded-xl border border-[#E2E8F0] bg-white px-4 text-sm text-[#1E293B] outline-none focus:border-[#3159A7]"
              >
                <option value="">Select bank</option>
                {banks.map((bank) => (
                  <option key={bank} value={bank}>
                    {bank}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="accountNumber"
                className="mb-2 block text-sm font-semibold text-[#1E293B]"
              >
                Account Number <span className="text-red-500">*</span>
              </label>

              <input
                id="accountNumber"
                type="text"
                inputMode="numeric"
                required
                value={accountNumber}
                onChange={(event) =>
                  setAccountNumber(event.target.value.replace(/\D/g, ""))
                }
                placeholder="Enter bank account number"
                className="h-[46px] w-full rounded-xl border border-[#E2E8F0] bg-white px-4 text-sm text-[#1E293B] placeholder:text-[#94A3B8] outline-none focus:border-[#3159A7]"
              />
            </div>

            <div>
              <label
                htmlFor="accountHolder"
                className="mb-2 block text-sm font-semibold text-[#1E293B]"
              >
                Account Holder Name <span className="text-red-500">*</span>
              </label>

              <input
                id="accountHolder"
                type="text"
                required
                maxLength={100}
                value={accountHolder}
                onChange={(event) => setAccountHolder(event.target.value)}
                placeholder="Enter account holder name"
                className="h-[46px] w-full rounded-xl border border-[#E2E8F0] bg-white px-4 text-sm text-[#1E293B] placeholder:text-[#94A3B8] outline-none focus:border-[#3159A7]"
              />
            </div>

            <div className="flex min-h-[56px] items-center justify-between rounded-xl bg-[#EFF6FF]/60 px-4">
              <span className="text-sm font-semibold text-[#1E293B]">
                Active Bank Account
              </span>

              <button
                type="button"
                role="switch"
                aria-checked={isActive}
                onClick={() => setIsActive(!isActive)}
                className={`relative h-6 w-12 cursor-pointer rounded-full transition-colors ${
                  isActive ? "bg-[#F59E0B]" : "bg-[#E2E8F0]"
                }`}
              >
                <span
                  className={`absolute top-[2px] h-5 w-5 rounded-full bg-white shadow-sm transition-all ${
                    isActive ? "left-[26px]" : "left-[2px]"
                  }`}
                />
              </button>
            </div>

            <div className="flex justify-end gap-3 pt-3">
              <button
                type="button"
                onClick={onClose}
                className="h-10 cursor-pointer rounded-xl bg-[#F1F5F9] px-5 text-sm font-semibold text-[#475569]"
              >
                Cancel
              </button>

              <button
                type="submit"
                className="flex h-10 cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#0F172A] px-5 text-sm font-semibold text-white shadow-sm"
              >
                <Save size={14} />
                Save Bank Account
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
