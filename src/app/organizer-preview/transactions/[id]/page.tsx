
"use client";

import { useEffect, useState } from "react";
import {
  ArrowLeft,
  ExternalLink,
  Check,
  X,
  ZoomIn,
} from "lucide-react";

type PaymentStatus =
  | "WAITING FOR CONFIRMATION"
  | "ACCEPTED"
  | "REJECTED";

type PaymentAction = "accept" | "reject";

type TransactionDetails = {
  code: string;
  date: string;
  eventName: string;
  eventCategory: string;
  customerName: string;
  customerEmail: string;
  quantity: number;
  ticketPrice: number;
  subtotal: number;
  voucherDiscount: number;
  couponDiscount: number;
  pointsDiscount: number;
  totalPayment: number;
  proofSubmittedAt: string;
  paymentProofUrl?: string;
};

const demoTransaction: TransactionDetails = {
  code: "TRX-20261018-001",
  date: "18 Oct 2026, 14:20",
  eventName: "Apex Marathon 2026",
  eventCategory: "Marathon & 10K Running",
  customerName: "Hendra Wijaya",
  customerEmail: "hendra.w@gmail.com",
  quantity: 1,
  ticketPrice: 300000,
  subtotal: 300000,
  voucherDiscount: 0,
  couponDiscount: 0,
  pointsDiscount: 0,
  totalPayment: 300000,
  proofSubmittedAt: "18 Oct 2026, 14:20",
};

const rupiah = (value: number) =>
  `Rp ${value.toLocaleString("id-ID")}`;

function DetailField({
  label,
  value,
  secondary,
}: {
  label: string;
  value: string;
  secondary?: string;
}) {
  return (
    <div className="border-b border-[#F1F5F9] pb-4 last:border-b-0 last:pb-0">
      <p className="mb-1 text-xs font-medium uppercase tracking-[1.2px] text-[#94A3B8]">
        {label}
      </p>

      <p className="text-sm font-bold leading-5 text-[#061B3A]">
        {value}
      </p>

      {secondary && (
        <p className="mt-0.5 text-xs leading-4 text-[#94A3B8]">
          {secondary}
        </p>
      )}
    </div>
  );
}

function BreakdownRow({
  label,
  amount,
  strong = false,
}: {
  label: string;
  amount: number;
  strong?: boolean;
}) {
  return (
    <div
      className={`flex items-center justify-between gap-3 ${
        strong
          ? "font-bold text-[#061B3A]"
          : "text-[#94A3B8]"
      }`}
    >
      <span>{label}</span>

      <span
        className={
          strong
            ? "text-[#061B3A]"
            : "text-[#64748B]"
        }
      >
        {amount < 0
          ? `- ${rupiah(-amount)}`
          : rupiah(amount)}
      </span>
    </div>
  );
}

// POPUP KONFIRMASI ACCEPT DAN REJECT PAYMENT
function PaymentConfirmationModal({
  action,
  onClose,
  onConfirm,
  isLoading,
}: {
  action: PaymentAction;
  onClose: () => void;
  onConfirm: () => void | Promise<void>;
  isLoading: boolean;
}) {
  const isAccept = action === "accept";

  useEffect(() => {
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape" && !isLoading) {
        onClose();
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      window.removeEventListener("keydown", handleEscape);
    };
  }, [isLoading, onClose]);

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div
        className="absolute inset-0 bg-[#061B3A]/60 backdrop-blur-[8px]"
        onClick={() => {
          if (!isLoading) onClose();
        }}
      />

      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="payment-modal-title"
        aria-describedby="payment-modal-description"
        className="relative z-10 flex w-full max-w-[448px] flex-col items-center gap-[8px] rounded-[16px] border border-[#F1F5F9] bg-white p-[24px] shadow-[0_25px_50px_-12px_rgba(0,0,0,0.25)]"
      >
        <div
          className={`flex h-[48px] w-[48px] shrink-0 items-center justify-center rounded-full ${
            isAccept ? "bg-[#FFF7ED]" : "bg-[#FEF2F2]"
          }`}
        >
          {isAccept ? (
            <Check
              size={24}
              strokeWidth={2}
              className="text-[#FF6B1A]"
            />
          ) : (
            <X
              size={24}
              strokeWidth={2}
              className="text-[#DC2626]"
            />
          )}
        </div>

        <div className="flex min-h-[36px] w-full items-center justify-center pb-[8px]">
          <h2
            id="payment-modal-title"
            className="text-center text-[20px] font-bold leading-[28px] text-[#061B3A]"
          >
            {isAccept
              ? "Accept Payment?"
              : "Reject Payment?"}
          </h2>
        </div>

        <div className="flex min-h-[20px] w-full items-center justify-center">
          <p
            id="payment-modal-description"
            className="text-center text-[14px] leading-[20px] text-[#64748B]"
          >
            {isAccept
              ? "Are you sure you want to accept this payment?"
              : "Are you sure you want to reject this payment?"}
          </p>
        </div>

        <div className="flex w-full items-center gap-[12px] pt-[16px]">
          <button
            type="button"
            onClick={onClose}
            disabled={isLoading}
            className="flex h-[42px] min-w-0 flex-1 items-center justify-center rounded-[12px] border border-[#E2E8F0] bg-white px-[16px] text-[14px] font-medium text-[#475569] shadow-[0_1px_2px_0_rgba(0,0,0,0.05)] hover:bg-[#F8FAFC] disabled:cursor-not-allowed disabled:opacity-50"
          >
            Cancel
          </button>

          <button
            type="button"
            onClick={() => void onConfirm()}
            disabled={isLoading}
            className={`flex h-[40px] min-w-0 flex-1 items-center justify-center rounded-[12px] px-[16px] text-[14px] font-medium text-white shadow-[0_1px_2px_0_rgba(0,0,0,0.05)] disabled:cursor-not-allowed disabled:opacity-50 ${
              isAccept
                ? "bg-[#FF6B1A] hover:bg-[#EA5A0C]"
                : "bg-[#DC2626] hover:bg-[#B91C1C]"
            }`}
          >
            {isLoading
              ? "Processing..."
              : isAccept
                ? "Accept Payment"
                : "Reject Payment"}
          </button>
        </div>
      </div>
    </div>
  );
}

// HALAMAN UTAMA TRANSACTION INFORMATION
export default function TransactionInformationPage({
  transaction = demoTransaction,
  onBack,
  onAccept,
  onReject,
}: {
  transaction?: TransactionDetails;
  onBack?: () => void;
  onAccept?: (code: string) => Promise<void> | void;
  onReject?: (code: string) => Promise<void> | void;
}) {
  const [status, setStatus] =
    useState<PaymentStatus>("WAITING FOR CONFIRMATION");

  const [busy, setBusy] = useState(false);
  const [proofOpen, setProofOpen] = useState(false);
  const [error, setError] = useState("");

  // STATE DAN HANDLER POPUP KONFIRMASI
  const [modalAction, setModalAction] =
    useState<PaymentAction | null>(null);

  const openPaymentModal = (action: PaymentAction) => {
    setModalAction(action);
    setError("");
  };

  const closePaymentModal = () => {
    if (!busy) setModalAction(null);
  };

  const changeStatus = async (next: PaymentStatus) => {
    setBusy(true);
    setError("");

    try {
      if (next === "ACCEPTED") {
        if (!onAccept) {
          setError(
            "Hubungkan onAccept ke API backend sebelum mengonfirmasi pembayaran."
          );
          return;
        }

        await onAccept(transaction.code);
      } else {
        if (!onReject) {
          setError(
            "Hubungkan onReject ke API backend sebelum menolak pembayaran."
          );
          return;
        }

        await onReject(transaction.code);
      }

      setStatus(next);
      setModalAction(null);
    } catch {
      setError(
        "Proses pembayaran gagal. Silakan coba lagi."
      );
    } finally {
      setBusy(false);
    }
  };

  const handlePaymentConfirmation = async () => {
    if (!modalAction || busy) return;

    await changeStatus(
      modalAction === "accept" ? "ACCEPTED" : "REJECTED"
    );
  };

  return (
    <main className="min-w-0 bg-[#F5F7FF] px-6 py-8 font-['Plus_Jakarta_Sans',sans-serif] text-[#061B3A] lg:px-8">
      <div className="mx-auto flex w-full max-w-[976px] flex-col gap-6">

        {/* BACK TO TRANSACTIONS */}
        <div>
          <button
            type="button"
            onClick={() =>
              onBack
                ? onBack()
                : window.history.back()
            }
            className="inline-flex h-9 items-center gap-2 rounded-lg border border-[#E9EFFB] bg-white px-4 text-xs font-semibold text-[#061B3A] hover:bg-[#F8FAFF]"
          >
            <ArrowLeft size={16} />
            Back to Transactions
          </button>
        </div>

        {/* CARD 1: TRANSACTION INFORMATION */}
        <section className="rounded-2xl border border-[#E9EFFB] bg-white p-6 shadow-[0_1px_2px_0_rgba(0,0,0,0.05)]">
          <div className="mb-6 flex flex-wrap items-start justify-between gap-3 border-b border-[#F1F5F9] pb-4">
            <div>
              <h1 className="text-lg font-bold leading-7">
                Transaction Information
              </h1>

              <p className="text-xs leading-4 text-[#94A3B8]">
                View transaction and payment details.
              </p>
            </div>

            <span
              className={`rounded-full border px-3 py-1 text-[10px] font-extrabold tracking-[0.4px] ${
                status === "ACCEPTED"
                  ? "border-[#A7F3D0] bg-[#ECFDF5] text-[#047857]"
                  : status === "REJECTED"
                    ? "border-[#FDA4AF] bg-[#FFF1F2] text-[#E11D48]"
                    : "border-[#FDE68A] bg-[#FFFBEB] text-[#B45309]"
              }`}
            >
              {status}
            </span>
          </div>

          <div className="grid gap-6 md:grid-cols-2">

            {/* LEFT COLUMN */}
            <div className="flex flex-col gap-4">
              <DetailField
                label="Transaction Code"
                value={transaction.code}
              />

              <DetailField
                label="Transaction Date"
                value={transaction.date}
              />

              <DetailField
                label="Event"
                value={transaction.eventName}
                secondary={transaction.eventCategory}
              />

              <DetailField
                label="Customer"
                value={transaction.customerName}
              />

              <DetailField
                label="Customer Email"
                value={transaction.customerEmail}
              />

              <DetailField
                label="Ticket Quantity"
                value={`${transaction.quantity} ticket${
                  transaction.quantity > 1 ? "s" : ""
                }`}
              />
            </div>

            {/* RIGHT COLUMN: FINANCIAL BREAKDOWN */}
            <div className="rounded-xl border border-[#F1F5F9] bg-[#FAFCFF] p-5 text-xs">
              <div className="flex flex-col gap-4">
                <BreakdownRow
                  label="Ticket Price"
                  amount={transaction.ticketPrice}
                  strong
                />

                <BreakdownRow
                  label="Subtotal"
                  amount={transaction.subtotal}
                  strong
                />

                <BreakdownRow
                  label="Voucher Discount"
                  amount={-transaction.voucherDiscount}
                />

                <BreakdownRow
                  label="Coupon Discount"
                  amount={-transaction.couponDiscount}
                />

                <BreakdownRow
                  label="Points Discount"
                  amount={-transaction.pointsDiscount}
                />
              </div>

              <div className="mt-5 flex items-end justify-between gap-3 border-t border-[#E9EFFB] pt-4">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[1.2px] text-[#94A3B8]">
                    Total Payment
                  </p>

                  <p className="mt-1 text-xl font-extrabold text-[#061B3A]">
                    {rupiah(transaction.totalPayment)}
                  </p>
                </div>

                <div className="text-right">
                  <p className="text-[10px] text-[#94A3B8]">
                    Status
                  </p>

                  <p className="text-[10px] font-extrabold text-[#C56A18]">
                    {status}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CARD 2: PAYMENT PROOF */}
        <section className="rounded-2xl border border-[#E9EFFB] bg-white p-6 shadow-[0_1px_2px_0_rgba(0,0,0,0.05)]">
          <div className="border-b border-[#F1F5F9] pb-4">
            <h2 className="text-lg font-bold leading-7">
              Payment Proof
            </h2>

            <p className="text-xs leading-4 text-[#94A3B8]">
              View the customer's payment proof.
            </p>
          </div>

          {/* META INFO */}
          <div className="my-4 flex flex-wrap items-center justify-between gap-3 text-xs">
            <span className="inline-flex items-center gap-2 text-[#64748B]">
              <span className="h-2 w-2 rounded-full bg-[#10B981]" />
              Submitted on {transaction.proofSubmittedAt}
            </span>

            <button
              type="button"
              onClick={() => setProofOpen(true)}
              className="inline-flex items-center gap-1 font-semibold text-[#FF6B1A] hover:underline"
            >
              View Full Image
              <ExternalLink size={13} />
            </button>
          </div>

          {/* PAYMENT PROOF PREVIEW */}
          <div className="relative flex min-h-[250px] items-center justify-center overflow-hidden rounded-xl border border-[#DEE9FC] bg-[#F7FAFF] p-5">
            <div className="absolute right-4 top-4 rotate-12 rounded border-2 border-[#C8D7EE] px-3 py-1 text-xs font-extrabold text-[#C8D7EE]">
              TRANSFER BERHASIL
            </div>

            {transaction.paymentProofUrl ? (
              <img
                src={transaction.paymentProofUrl}
                alt="Bukti pembayaran pelanggan"
                className="max-h-[340px] max-w-full rounded-lg object-contain"
              />
            ) : (
              <div className="w-full max-w-[450px] rounded-lg border border-[#DEE9FC] bg-white p-5 shadow-[0_1px_2px_rgba(0,0,0,0.05)]">
                <div className="mb-5 flex items-center justify-between gap-3">
                  <strong className="text-sm text-[#1E3A8A]">
                    m-Transfer BCA
                  </strong>

                  <span className="rounded border border-[#A7F3D0] bg-[#ECFDF5] px-2 py-1 text-[10px] font-bold text-[#059669]">
                    BERHASIL
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-4 text-[10px]">
                  <div>
                    <p className="text-[#94A3B8]">
                      TANGGAL / WAKTU
                    </p>
                    <strong>18/10/2026 14:18:22</strong>
                  </div>

                  <div>
                    <p className="text-[#94A3B8]">
                      NO. REFERENSI
                    </p>
                    <strong>018274910283</strong>
                  </div>

                  <div>
                    <p className="text-[#94A3B8]">
                      PENGIRIM
                    </p>
                    <strong>
                      {transaction.customerName.toUpperCase()}
                    </strong>
                  </div>

                  <div>
                    <p className="text-[#94A3B8]">
                      REKENING TUJUAN
                    </p>
                    <strong>
                      Apex Marathon Organizers
                    </strong>
                  </div>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-[#E9EFFB] pt-4 text-xs">
                  <span className="text-[#94A3B8]">
                    JUMLAH TRANSFER
                  </span>

                  <strong className="text-[#1E3A8A]">
                    {rupiah(transaction.totalPayment)}
                  </strong>
                </div>
              </div>
            )}
          </div>
        </section>

        {/* CARD 3: PAYMENT CONFIRMATION */}
        <section className="rounded-2xl border border-[#E9EFFB] bg-white p-6 shadow-[0_1px_2px_0_rgba(0,0,0,0.05)]">
          <div className="border-b border-[#F1F5F9] pb-4">
            <h2 className="text-lg font-bold leading-7">
              Payment Confirmation
            </h2>

            <p className="text-xs leading-4 text-[#94A3B8]">
              Review and confirm the customer's payment.
            </p>
          </div>

          {error && (
            <p
              role="alert"
              className="mt-3 text-xs font-semibold text-[#E11D48]"
            >
              {error}
            </p>
          )}

          {/* ACTION BUTTONS: MEMBUKA POPUP KONFIRMASI */}
          <div className="flex min-h-[46px] flex-wrap items-center justify-end gap-3 pt-2">
            <button
              type="button"
              disabled={
                busy ||
                status !== "WAITING FOR CONFIRMATION"
              }
              onClick={() => openPaymentModal("reject")}
              className="inline-flex h-[38px] items-center justify-center gap-2 rounded-xl border border-[#FDA4AF] bg-white px-5 text-xs font-semibold text-[#E11D48] shadow-[0_1px_2px_rgba(0,0,0,0.05)] hover:bg-[#FFF1F2] disabled:cursor-not-allowed disabled:opacity-50"
            >
              <X size={16} />
              Reject Payment
            </button>

            <button
              type="button"
              disabled={
                busy ||
                status !== "WAITING FOR CONFIRMATION"
              }
              onClick={() => openPaymentModal("accept")}
              className="inline-flex h-9 items-center justify-center gap-2 rounded-xl bg-[#FF6B1A] px-5 text-xs font-bold text-white shadow-[0_1px_2px_rgba(0,0,0,0.05)] hover:bg-[#ED5D0D] disabled:cursor-not-allowed disabled:opacity-50"
            >
              <Check size={16} />
              Accept Payment
            </button>
          </div>
        </section>
      </div>

      {/* FULL IMAGE MODAL */}
      {proofOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Payment proof"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#061B3A]/75 p-6"
          onClick={() => setProofOpen(false)}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-3xl overflow-auto rounded-xl bg-white p-6"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setProofOpen(false)}
              aria-label="Close"
              className="absolute right-4 top-4 rounded-lg p-2 hover:bg-[#F1F5F9]"
            >
              <X size={20} />
            </button>

            <h3 className="mb-5 flex items-center gap-2 text-lg font-bold">
              <ZoomIn size={20} />
              Payment Proof
            </h3>

            {transaction.paymentProofUrl ? (
              <img
                src={transaction.paymentProofUrl}
                alt="Full payment proof"
                className="mx-auto max-h-[70vh] max-w-full object-contain"
              />
            ) : (
              <p className="text-sm text-[#64748B]">
                Gambar bukti transfer asli belum tersedia.
                Isi paymentProofUrl dengan URL dari backend.
              </p>
            )}
          </div>
        </div>
      )}

      {/* POPUP ACCEPT / REJECT PAYMENT */}
      {modalAction && (
        <PaymentConfirmationModal
          action={modalAction}
          onClose={closePaymentModal}
          onConfirm={handlePaymentConfirmation}
          isLoading={busy}
        />
      )}
    </main>
  );
}
