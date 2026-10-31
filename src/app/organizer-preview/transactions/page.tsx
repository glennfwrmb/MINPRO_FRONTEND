
"use client";

import { useMemo, useState } from "react";
import {
  Search,
  ChevronRight,
  ChevronLeft,
  X,
  Zap,
  Monitor,
  Music2,
  FileText,
  ReceiptText,
} from "lucide-react";

type TransactionStatus =
  | "WAITING_FOR_PAYMENT"
  | "WAITING_FOR_CONFIRMATION"
  | "PAID"
  | "REJECTED"
  | "EXPIRED"
  | "CANCELLED";

type EventIcon = "running" | "tech" | "music" | "creative";

interface Transaction {
  id: string;
  code: string;
  date: string;
  eventName: string;
  eventCategory: string;
  eventIcon: EventIcon;
  customerName: string;
  customerEmail: string;
  quantity: number;
  amount: number;
  status: TransactionStatus;
}

type FilterValue = "ALL" | TransactionStatus;

// =====================================================
// DATA TRANSAKSI
// =====================================================
// Data dummy telah dihapus.
// Ketika belum ada transaksi, tampilkan No Transactions Yet.
// Nantinya array ini diganti dengan data dari backend.
// =====================================================

const transactions: Transaction[] = [];

const filters: { label: string; value: FilterValue }[] = [
  { label: "All", value: "ALL" },
  { label: "Waiting for Payment", value: "WAITING_FOR_PAYMENT" },
  {
    label: "Waiting for Confirmation",
    value: "WAITING_FOR_CONFIRMATION",
  },
  { label: "Paid", value: "PAID" },
  { label: "Rejected", value: "REJECTED" },
  { label: "Expired", value: "EXPIRED" },
  { label: "Cancelled", value: "CANCELLED" },
];

const statusLabels: Record<TransactionStatus, string> = {
  WAITING_FOR_PAYMENT: "WAITING FOR PAYMENT",
  WAITING_FOR_CONFIRMATION: "WAITING FOR CONFIRMATION",
  PAID: "PAID",
  REJECTED: "REJECTED",
  EXPIRED: "EXPIRED",
  CANCELLED: "CANCELLED",
};

function formatRupiah(value: number) {
  return `Rp ${new Intl.NumberFormat("id-ID").format(value)}`;
}

function EventIconBadge({ type }: { type: EventIcon }) {
  const styles: Record<EventIcon, string> = {
    running: "bg-[#061B3A]",
    tech: "bg-[#0D9488]",
    music: "bg-[#FF6259]",
    creative: "bg-[#5845E8]",
  };

  const icons = {
    running: <Zap size={16} strokeWidth={2} />,
    tech: <Monitor size={16} strokeWidth={2} />,
    music: <Music2 size={16} strokeWidth={2} />,
    creative: <FileText size={16} strokeWidth={2} />,
  };

  return (
    <div
      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-white ${styles[type]}`}
    >
      {icons[type]}
    </div>
  );
}

function StatusBadge({ status }: { status: TransactionStatus }) {
  const styles: Record<TransactionStatus, string> = {
    WAITING_FOR_CONFIRMATION:
      "border-[#FCD77D] bg-[#FFFBEB] text-[#F97316]",
    WAITING_FOR_PAYMENT:
      "border-[#BFDBFE] bg-[#EFF6FF] text-[#3B82F6]",
    PAID: "border-[#A7F3D0] bg-[#ECFDF5] text-[#10B981]",
    REJECTED: "border-[#FECDD3] bg-[#FFF1F2] text-[#F43F5E]",
    EXPIRED: "border-[#E2E8F0] bg-[#F8FAFC] text-[#64748B]",
    CANCELLED: "border-[#E2E8F0] bg-[#F8FAFC] text-[#64748B]",
  };

  return (
    <span
      className={`inline-flex max-w-[132px] items-center justify-center rounded-full border px-3 py-1 text-center text-[11px] font-semibold leading-[14px] ${styles[status]}`}
    >
      {statusLabels[status]}
    </span>
  );
}

function FilterButton({
  label,
  value,
  activeFilter,
  count,
  onClick,
}: {
  label: string;
  value: FilterValue;
  activeFilter: FilterValue;
  count: number;
  onClick: () => void;
}) {
  const isActive = activeFilter === value;
  const isAll = value === "ALL";
  const isConfirmation = value === "WAITING_FOR_CONFIRMATION";

  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={isActive}
      className={[
        "inline-flex h-[34px] shrink-0 items-center gap-1.5 rounded-lg px-3",
        "text-[12px] leading-4 transition-colors",
        isActive && isAll
          ? "border border-[#FFCEB5] bg-[#FFF3EC] font-semibold text-[#FF6B1A]"
          : isActive && isConfirmation
            ? "border border-[#FCD77D] bg-[#FFFBEB] font-semibold text-[#C56A16]"
            : isActive
              ? "border border-[#FFCEB5] bg-[#FFF3EC] font-semibold text-[#FF6B1A]"
              : "border border-transparent bg-transparent font-medium text-[#71809B] hover:bg-[#F6F8FF]",
      ].join(" ")}
    >
      <span>{label}</span>

      {(isAll || (isConfirmation && count > 0)) && (
        <span
          className={[
            "flex h-[16px] min-w-[16px] items-center justify-center rounded-[5px] px-1",
            "text-[10px] font-bold leading-[14px]",
            isAll && isActive
              ? "bg-[#FF6B1A] text-white"
              : isConfirmation
                ? "bg-[#F59E0B] text-white"
                : "bg-[#EDF2FF] text-[#4D5E81]",
          ].join(" ")}
        >
          {count}
        </span>
      )}
    </button>
  );
}

// =====================================================
// NO TRANSACTIONS YET
// =====================================================
// Empty State berdasarkan screenshot Figma.
// Ditampilkan ketika belum ada transaksi sama sekali.
// =====================================================

function NoTransactionsYet() {
  return (
    <div
      className={[
        "mt-6 flex min-h-[291.4px] w-full flex-col",
        "items-center justify-center gap-[7.4px]",
        "rounded-[16px] border border-[#E9EFFB]",
        "bg-[#F8FAFC]/50 px-16 py-4",
      ].join(" ")}
    >
      {/* Background + Border + Shadow */}
      <div
        className={[
          "flex h-16 w-16 shrink-0 items-center",
          "justify-center rounded-[16px]",
          "border border-[#DBEAFE] bg-[#EFF6FF]",
          "shadow-[0_1px_2px_0_rgba(0,0,0,0.05)]",
        ].join(" ")}
      >
        {/* SVG Icon */}
        <ReceiptText
          size={32}
          strokeWidth={1.8}
          className="text-[#2563EB]"
        />
      </div>

      {/* Heading 3 */}
      <h3
        className={[
          "w-full text-center",
          "text-[20px] font-bold leading-[28px]",
          "tracking-[-0.5px] text-[#061B3A]",
        ].join(" ")}
      >
        No Transactions Yet
      </h3>

      {/* Description Container */}
      <div className="w-full max-w-[448px]">
        <p
          className={[
            "text-center text-[14px] font-normal",
            "leading-[22.8px] text-[#64748B]",
          ].join(" ")}
        >
          Transactions for your events will appear here once customers start
          purchasing tickets.
        </p>
      </div>
    </div>
  );
}

// =====================================================
// NO TRANSACTIONS FOUND
// =====================================================
// Ditampilkan jika transaksi sebenarnya ada,
// tetapi tidak cocok dengan search atau filter.
// =====================================================

function NoTransactionsFound() {
  return (
    <div className="flex min-h-[220px] flex-col items-center justify-center rounded-[12px] border border-[#E2E8F0] bg-[#F8FAFC]/50 px-6 py-10 text-center">
      <Search size={28} className="mb-4 text-[#94A3B8]" />

      <h3 className="text-[16px] font-bold text-[#061B3A]">
        No Transactions Found
      </h3>

      <p className="mt-2 text-[12px] text-[#94A3B8]">
        No transactions match your current search or filter.
      </p>
    </div>
  );
}

// =====================================================
// TRANSACTION DETAILS MODAL
// =====================================================
// Tetap dipertahankan.
// Muncul ketika tombol View Details diklik.
// =====================================================

function TransactionDetailsModal({
  transaction,
  onClose,
}: {
  transaction: Transaction;
  onClose: () => void;
}) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#061B3A]/50 p-4"
      role="presentation"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="transaction-detail-title"
        className="w-full max-w-[520px] rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-xl"
      >
        <div className="mb-5 flex items-start justify-between gap-4">
          <div>
            <h2
              id="transaction-detail-title"
              className="text-[20px] font-bold text-[#061B3A]"
            >
              Transaction Details
            </h2>

            <p className="mt-1 text-[12px] text-[#94A3B8]">
              {transaction.code}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close transaction details"
            className="rounded-lg p-2 text-[#4D5E81] hover:bg-[#F6F8FF]"
          >
            <X size={18} />
          </button>
        </div>

        <div className="space-y-4 text-[13px]">
          <div className="flex justify-between gap-4">
            <span className="text-[#94A3B8]">Event</span>
            <span className="text-right font-semibold text-[#061B3A]">
              {transaction.eventName}
            </span>
          </div>

          <div className="flex justify-between gap-4">
            <span className="text-[#94A3B8]">Customer</span>
            <span className="text-right font-semibold text-[#061B3A]">
              {transaction.customerName}
            </span>
          </div>

          <div className="flex justify-between gap-4">
            <span className="text-[#94A3B8]">Date</span>
            <span className="text-right text-[#061B3A]">
              {transaction.date}
            </span>
          </div>

          <div className="flex justify-between gap-4">
            <span className="text-[#94A3B8]">Tickets</span>
            <span className="font-semibold text-[#061B3A]">
              {transaction.quantity}
            </span>
          </div>

          <div className="flex items-center justify-between gap-4">
            <span className="text-[#94A3B8]">Status</span>
            <StatusBadge status={transaction.status} />
          </div>

          <div className="flex justify-between gap-4 border-t border-[#E2E8F0] pt-4">
            <span className="font-semibold text-[#061B3A]">
              Total Amount
            </span>

            <span className="text-[16px] font-bold text-[#061B3A]">
              {formatRupiah(transaction.amount)}
            </span>
          </div>
        </div>

        <button
          type="button"
          onClick={onClose}
          className="mt-6 w-full rounded-lg bg-[#FF6B1A] px-4 py-3 text-[13px] font-semibold text-white hover:bg-[#EB5D0D]"
        >
          Close
        </button>
      </div>
    </div>
  );
}

const ITEMS_PER_PAGE = 4;

// =====================================================
// TRANSACTIONS PAGE
// =====================================================

export default function TransactionsPage() {
  const [search, setSearch] = useState("");
  const [activeFilter, setActiveFilter] =
    useState<FilterValue>("ALL");
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedTransaction, setSelectedTransaction] =
    useState<Transaction | null>(null);

  const filteredTransactions = useMemo(() => {
    const keyword = search.trim().toLowerCase();

    return transactions.filter((transaction) => {
      const matchesFilter =
        activeFilter === "ALL" ||
        transaction.status === activeFilter;

      const matchesSearch =
        keyword.length === 0 ||
        transaction.code.toLowerCase().includes(keyword) ||
        transaction.customerName.toLowerCase().includes(keyword) ||
        transaction.customerEmail.toLowerCase().includes(keyword) ||
        transaction.eventName.toLowerCase().includes(keyword);

      return matchesFilter && matchesSearch;
    });
  }, [search, activeFilter]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredTransactions.length / ITEMS_PER_PAGE),
  );

  const safePage = Math.min(currentPage, totalPages);

  const startIndex = (safePage - 1) * ITEMS_PER_PAGE;

  const paginatedTransactions = filteredTransactions.slice(
    startIndex,
    startIndex + ITEMS_PER_PAGE,
  );

  const firstItem =
    filteredTransactions.length === 0 ? 0 : startIndex + 1;

  const lastItem = Math.min(
    startIndex + ITEMS_PER_PAGE,
    filteredTransactions.length,
  );

  const confirmationCount = transactions.filter(
    (transaction) =>
      transaction.status === "WAITING_FOR_CONFIRMATION",
  ).length;

  // True jika belum ada transaksi sama sekali.
  const isEmpty = transactions.length === 0;

  return (
    <section
      className="w-full min-w-0 rounded-[16px] border border-[#E2E8F0] bg-white px-6 py-7 shadow-[0_1px_2px_0_rgba(6,27,58,0.03)]"
      style={{
        fontFamily: '"Plus Jakarta Sans", sans-serif',
      }}
    >
      {/* Card Header & Subtitle */}
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#EEF2F7] pb-5">
        <div className="space-y-1">
          <h1 className="text-[18px] font-bold leading-[26px] tracking-[-0.3px] text-[#061B3A]">
            Transaction Management
          </h1>

          <p className="text-[12px] font-normal leading-[18px] text-[#94A3B8]">
            View transactions and review payment proofs.
          </p>
        </div>

        <p className="pt-2 text-[11px] leading-[16px] text-[#94A3B8]">
          Total Recorded:{" "}
          <span className="font-bold text-[#061B3A]">
            {transactions.length} items
          </span>
        </p>
      </div>

      {/* Search & Filter Controls */}
      <div className="mt-6">
        <div className="relative w-full">
          <Search
            size={17}
            strokeWidth={2}
            className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#94A3B8]"
          />

          <input
            type="search"
            value={search}
            onChange={(event) => {
              setSearch(event.target.value);
              setCurrentPage(1);
            }}
            placeholder="Search transaction code or customer..."
            aria-label="Search transactions"
            className="h-[44px] w-full rounded-[12px] border border-[#E2E8F0] bg-[#F8FAFC] pl-11 pr-4 text-[12px] font-normal text-[#061B3A] outline-none transition-colors placeholder:text-[#8491A7] focus:border-[#FF6B1A] focus:bg-white focus:ring-2 focus:ring-[#FF6B1A]/10"
          />
        </div>

        <div className="mt-4 flex w-full items-center gap-2 overflow-x-auto pb-1">
          {filters.map((filter) => (
            <FilterButton
              key={filter.value}
              label={filter.label}
              value={filter.value}
              activeFilter={activeFilter}
              count={
                filter.value === "ALL"
                  ? transactions.length
                  : filter.value === "WAITING_FOR_CONFIRMATION"
                    ? confirmationCount
                    : 0
              }
              onClick={() => {
                setActiveFilter(filter.value);
                setCurrentPage(1);
              }}
            />
          ))}
        </div>
      </div>

      {/* ================================================= */}
      {/* NO TRANSACTIONS YET / TRANSACTIONS TABLE */}
      {/* ================================================= */}

      {isEmpty ? (
        // ===============================================
        // NO TRANSACTIONS YET
        // Halaman awal ketika data transaksi kosong.
        // ===============================================
        <NoTransactionsYet />
      ) : filteredTransactions.length === 0 ? (
        <div className="mt-6">
          <NoTransactionsFound />
        </div>
      ) : (
        <>
          {/* =========================================== */}
          {/* TRANSACTIONS TABLE */}
          {/* Ditampilkan jika sudah ada transaksi. */}
          {/* =========================================== */}

          <div className="mt-6 w-full overflow-x-auto rounded-[12px] border border-[#E2E8F0]">
            <table className="w-full min-w-[920px] table-fixed border-collapse text-left">
              <colgroup>
                <col className="w-[16%]" />
                <col className="w-[20%]" />
                <col className="w-[21%]" />
                <col className="w-[13%]" />
                <col className="w-[15%]" />
                <col className="w-[15%]" />
              </colgroup>

              <thead className="bg-[#F8FAFC]">
                <tr className="h-[48px] border-b border-[#E2E8F0]">
                  {[
                    "TRANSACTION CODE",
                    "EVENT",
                    "CUSTOMER",
                    "AMOUNT",
                    "STATUS",
                    "ACTIONS",
                  ].map((heading, index) => (
                    <th
                      key={heading}
                      scope="col"
                      className={`px-4 text-[11px] font-bold leading-4 text-[#94A3B8] ${
                        index === 5 ? "text-right" : "text-left"
                      }`}
                    >
                      {heading}
                    </th>
                  ))}
                </tr>
              </thead>

              <tbody>
                {paginatedTransactions.map((transaction) => (
                  <tr
                    key={transaction.id}
                    className="h-[116px] border-b border-[#EDF2F7] bg-white last:border-b-0 hover:bg-[#FCFDFF]"
                  >
                    {/* Transaction Code */}
                    <td className="px-4 py-4 align-middle">
                      <div className="space-y-1">
                        <p className="whitespace-nowrap font-mono text-[11px] font-bold leading-4 text-[#061B3A]">
                          {transaction.code}
                        </p>

                        <p className="text-[11px] leading-[16px] text-[#94A3B8]">
                          {transaction.date}
                        </p>
                      </div>
                    </td>

                    {/* Event */}
                    <td className="px-4 py-4 align-middle">
                      <div className="flex items-center gap-3">
                        <EventIconBadge
                          type={transaction.eventIcon}
                        />

                        <div className="min-w-0">
                          <p className="text-[13px] font-bold leading-[18px] text-[#061B3A]">
                            {transaction.eventName}
                          </p>

                          <p className="mt-1 text-[11px] font-normal leading-[17px] text-[#94A3B8]">
                            {transaction.eventCategory}
                          </p>
                        </div>
                      </div>
                    </td>

                    {/* Customer */}
                    <td className="px-4 py-4 align-middle">
                      <div className="min-w-0 space-y-1">
                        <p className="text-[13px] font-bold leading-[18px] text-[#061B3A]">
                          {transaction.customerName}
                        </p>

                        <p className="text-[11px] leading-[16px] text-[#94A3B8]">
                          {transaction.customerEmail}
                          {" • "}
                          {transaction.quantity}{" "}
                          {transaction.quantity === 1
                            ? "ticket"
                            : "tickets"}
                        </p>
                      </div>
                    </td>

                    {/* Amount */}
                    <td className="px-4 py-4 align-middle">
                      <span className="whitespace-nowrap text-[13px] font-bold leading-[20px] text-[#061B3A]">
                        {formatRupiah(transaction.amount)}
                      </span>
                    </td>

                    {/* Status */}
                    <td className="px-4 py-4 align-middle">
                      <StatusBadge status={transaction.status} />
                    </td>

                    {/* Actions */}
                    <td className="px-4 py-4 text-right align-middle">
                      <button
                        type="button"
                        onClick={() =>
                          setSelectedTransaction(transaction)
                        }
                        className="inline-flex h-[32px] items-center justify-center gap-1.5 whitespace-nowrap rounded-[8px] border border-[#E2E8F0] bg-white px-3 text-[12px] font-semibold leading-4 text-[#061B3A] shadow-[0_1px_2px_0_rgba(0,0,0,0.05)] transition-colors hover:border-[#FF6B1A] hover:text-[#FF6B1A]"
                      >
                        View Details

                        <ChevronRight
                          size={14}
                          strokeWidth={1.8}
                          className="text-[#94A3B8]"
                        />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* =========================================== */}
          {/* PAGINATION BAR */}
          {/* Hanya tampil jika ada transaksi. */}
          {/* =========================================== */}

          <div className="mt-7 flex min-h-[32px] flex-wrap items-center justify-between gap-4">
            <p className="text-[12px] font-normal leading-[16px] text-[#4D5E81]">
              Showing{" "}
              <span className="font-bold text-[#061B3A]">
                {firstItem}–{lastItem}
              </span>{" "}
              of{" "}
              <span className="font-bold text-[#061B3A]">
                {filteredTransactions.length}
              </span>{" "}
              transactions
            </p>

            <div className="flex items-center gap-1">
              <button
                type="button"
                disabled={safePage === 1}
                onClick={() => setCurrentPage(safePage - 1)}
                className="inline-flex h-[30px] items-center justify-center gap-1 rounded-[8px] border border-[#E2E8F0] bg-white px-3 text-[12px] font-medium leading-[16px] text-[#94A3B8] shadow-[0_1px_2px_0_rgba(0,0,0,0.05)] transition-colors hover:bg-[#F8FAFC] disabled:cursor-not-allowed disabled:opacity-50"
              >
                <ChevronLeft size={12} />
                Previous
              </button>

              {Array.from(
                { length: totalPages },
                (_, index) => index + 1,
              ).map((page) => (
                <button
                  key={page}
                  type="button"
                  onClick={() => setCurrentPage(page)}
                  aria-current={
                    page === safePage ? "page" : undefined
                  }
                  className={
                    page === safePage
                      ? "flex h-[32px] w-[32px] items-center justify-center rounded-[8px] bg-[#FF6B1A] text-[12px] font-bold leading-[16px] text-white shadow-[0_1px_2px_0_rgba(255,107,26,0.3)]"
                      : "flex h-[32px] w-[32px] items-center justify-center rounded-[8px] border border-[#E2E8F0] bg-white text-[12px] font-medium text-[#4D5E81] hover:bg-[#F8FAFC]"
                  }
                >
                  {page}
                </button>
              ))}

              <button
                type="button"
                disabled={safePage === totalPages}
                onClick={() => setCurrentPage(safePage + 1)}
                className="inline-flex h-[30px] items-center justify-center gap-1 rounded-[8px] border border-[#E2E8F0] bg-white px-3 text-[12px] font-medium leading-[16px] text-[#94A3B8] shadow-[0_1px_2px_0_rgba(0,0,0,0.05)] transition-colors hover:bg-[#F8FAFC] disabled:cursor-not-allowed disabled:opacity-50"
              >
                Next
                <ChevronRight size={12} />
              </button>
            </div>
          </div>
        </>
      )}

      {/* =============================================== */}
      {/* TRANSACTION DETAILS MODAL */}
      {/* =============================================== */}

      {selectedTransaction && (
        <TransactionDetailsModal
          transaction={selectedTransaction}
          onClose={() => setSelectedTransaction(null)}
        />
      )}
    </section>
  );
}
