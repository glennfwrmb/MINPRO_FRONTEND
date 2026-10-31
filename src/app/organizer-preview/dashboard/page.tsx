'use client';

import { useState } from 'react';
import Link from 'next/link';
import type { ReactNode } from 'react';

import {
  CalendarDays,
  Ticket,
  CircleDollarSign,
  UsersRound,
  ChartNoAxesCombined,
  CreditCard,
  ArrowRight,
} from 'lucide-react';

import type { LucideIcon } from 'lucide-react';

// ========================================
// TYPES
// ========================================

type TransactionStatus = 'PAID' | 'WAITING' | 'REJECTED';

type Transaction = {
  id: string;
  date: string;
  event: string;
  customer: string;
  amount: number;
  status: TransactionStatus;
};

type EventItem = {
  id: string;
  title: string;
  date: string;
  location: string;
  status: 'DRAFT' | 'PUBLISHED' | 'COMPLETED' | 'CANCELLED';
};

type Attendee = {
  id: string;
  name: string;
  event: string;
  quantity: number;
  totalPaid: number;
};

type Statistic = {
  label: string;
  tickets: number;
  revenue: number;
};

// ========================================
// DATA SEMENTARA
// ========================================

// Semua array dikosongkan karena data asli
// nantinya akan diambil dari backend/API.

const transactions: Transaction[] = [];

const events: EventItem[] = [];

const attendees: Attendee[] = [];

const statistics: Statistic[] = [];

// ========================================
// HELPER
// ========================================

const rupiah = (value: number) =>
  `Rp ${new Intl.NumberFormat('id-ID').format(value)}`;

const formatNumber = (value: number) =>
  new Intl.NumberFormat('en-US').format(value);

// ========================================
// EMPTY STATE
// ========================================

function EmptyState({
  icon: Icon,
  title,
  description,
}: {
  icon: LucideIcon;
  title: string;
  description: string;
}) {
  return (
    <div className="flex min-h-[235px] flex-col items-center justify-center px-4 py-8 text-center">
      <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-[#EEF3FF] text-[#5976D4]">
        <Icon size={22} />
      </div>

      <p className="text-[13px] font-bold text-[#061B3A]">{title}</p>

      <p className="mt-2 max-w-[270px] text-[12px] leading-5 text-[#7D90B2]">
        {description}
      </p>
    </div>
  );
}

// ========================================
// SHARED PANEL
// ========================================

function Panel({
  title,
  description,
  href,
  children,
  action,
}: {
  title: string;
  description: string;
  href?: string;
  children: ReactNode;
  action?: ReactNode;
}) {
  return (
    <section className="min-w-0 rounded-2xl border border-[#DFE7F7] bg-white p-5 shadow-sm sm:p-6">
      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[#E4EBF8] pb-4">
        <div>
          <h2 className="text-[17px] font-bold text-[#061B3A]">{title}</h2>

          <p className="mt-1 text-[12px] text-[#8293B5]">{description}</p>
        </div>

        {action}

        {href && (
          <Link
            href={href}
            className="inline-flex shrink-0 items-center gap-1 text-[12px] font-semibold text-[#FE650E] hover:underline"
          >
            View All
            <ArrowRight size={14} />
          </Link>
        )}
      </div>

      {children}
    </section>
  );
}

// ========================================
// DASHBOARD PAGE
// ========================================

export default function OrganizerDashboardPage() {
  const [period, setPeriod] = useState<'Day' | 'Month' | 'Year'>('Month');

  const [dateRange, setDateRange] = useState('2026');

  // ========================================
  // SUMMARY DATA
  // ========================================

  // Nantinya data dihitung dari hasil API.
  // Saat ini semua array masih kosong.

  const paidTransactions = transactions.filter(
    (transaction) => transaction.status === 'PAID',
  );

  const totalRevenue = paidTransactions.reduce(
    (total, transaction) => total + transaction.amount,
    0,
  );

  const totalTicketsSold = attendees.reduce(
    (total, attendee) => total + attendee.quantity,
    0,
  );

  const totalAttendees = attendees.length;

  const totalEvents = events.length;

  const cards = [
    {
      label: 'Total Events',
      value: formatNumber(totalEvents),
      detail: 'Total events created',
      icon: CalendarDays,
      bg: 'bg-[#EEF3FF]',
      color: 'text-[#4D80FF]',
    },
    {
      label: 'Total Tickets Sold',
      value: formatNumber(totalTicketsSold),
      detail: 'Total tickets sold for your events',
      icon: Ticket,
      bg: 'bg-[#FFF0E8]',
      color: 'text-[#FE650E]',
    },
    {
      label: 'Total Revenue',
      value: rupiah(totalRevenue),
      detail: 'Revenue from paid transactions',
      icon: CircleDollarSign,
      bg: 'bg-[#E7F8EF]',
      color: 'text-[#00B979]',
    },
    {
      label: 'Total Attendees',
      value: formatNumber(totalAttendees),
      detail: 'Attendees with paid transactions',
      icon: UsersRound,
      bg: 'bg-[#F1EAFE]',
      color: 'text-[#8C4BFF]',
    },
  ];

  return (
    <div className="mx-auto w-full max-w-[1450px]">
      {/* ========================================
    DASHBOARD HEADER
    Hanya menampilkan filter tanggal
======================================== */}

      <div className="mb-7 flex items-center justify-start">
        {/* DATE RANGE - UI sementara */}
        <label className="flex items-center gap-2 rounded-xl border border-[#DFE7F7] bg-white px-4 py-3 text-[12px] font-semibold shadow-sm">
          <CalendarDays size={16} className="text-[#FE650E]" />

          <span className="sr-only">Statistics year</span>

          <select
            value={dateRange}
            onChange={(e) => setDateRange(e.target.value)}
            className="bg-transparent outline-none"
          >
            <option value="2026">1 Jan 2026 – 31 Dec 2026</option>

            <option value="2027">1 Jan 2027 – 31 Dec 2027</option>
          </select>
        </label>
      </div>

      {/* ========================================
          SUMMARY CARDS
      ======================================== */}

      <div className="mb-8 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {cards.map(({ label, value, detail, icon: Icon, bg, color }) => (
          <div
            key={label}
            className="min-h-[165px] rounded-2xl border border-[#DFE7F7] bg-white p-5 shadow-sm"
          >
            <div className="flex items-start justify-between gap-2">
              <p className="text-[13px] font-medium text-[#385078]">{label}</p>

              <div className={`rounded-xl p-3 ${bg} ${color}`}>
                <Icon size={19} />
              </div>
            </div>

            <p className="mt-3 break-words text-[26px] font-extrabold tracking-tight">
              {value}
            </p>

            <p className="mt-1 text-[11px] text-[#92A1BF]">{detail}</p>
          </div>
        ))}
      </div>

      {/* ========================================
          DASHBOARD CONTENT
      ======================================== */}

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-12">
        {/* ========================================
            EVENT STATISTICS
        ======================================== */}

        <div className="xl:col-span-7">
          <Panel
            title="Event Statistics"
            description="Track ticket sales and revenue over time."
            action={
              <div className="flex rounded-xl border border-[#E2E8F7] bg-[#F4F6FF] p-1">
                {(['Day', 'Month', 'Year'] as const).map((item) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setPeriod(item)}
                    className={`rounded-lg px-3 py-2 text-[11px] ${
                      period === item
                        ? 'border border-[#FFD5C0] bg-white font-semibold text-[#FE650E]'
                        : 'text-[#52688C]'
                    }`}
                  >
                    {item}
                  </button>
                ))}
              </div>
            }
          >
            {/* ========================================
                CONDITIONAL RENDERING #1

                Jika statistics.length > 0:
                tampilkan grafik/data statistik.

                Jika statistics.length === 0:
                tampilkan Empty State.
            ======================================== */}

            {statistics.length > 0 ? (
              <div className="space-y-3 py-5">
                <p className="text-xs text-[#52688C]">
                  Tickets Sold (pcs) · Revenue (Rp)
                </p>

                {statistics.map((item) => {
                  const maxTickets = Math.max(
                    ...statistics.map((s) => s.tickets),
                    1,
                  );

                  const percentage = (item.tickets / maxTickets) * 100;

                  return (
                    <div
                      key={item.label}
                      className="grid grid-cols-[60px_1fr_90px] items-center gap-3 text-xs"
                    >
                      <span>{item.label}</span>

                      <div className="h-4 rounded bg-[#EDF3FC]">
                        <div
                          className="h-4 rounded bg-[#23B2D0]"
                          style={{
                            width: `${Math.min(100, percentage)}%`,
                          }}
                        />
                      </div>

                      <span className="text-right">{rupiah(item.revenue)}</span>
                    </div>
                  );
                })}
              </div>
            ) : (
              <EmptyState
                icon={ChartNoAxesCombined}
                title="No Statistics Available Yet"
                description="Sales and revenue data will appear here once events and transactions are recorded."
              />
            )}
          </Panel>
        </div>

        {/* ========================================
            TRANSACTIONS OVERVIEW
        ======================================== */}

        <div className="xl:col-span-5">
          <Panel
            title="Transactions Overview"
            description="Latest ticket transactions for your events."
            href="/organizer/transactions"
          >
            {/* ========================================
                CONDITIONAL RENDERING #2

                Jika transactions.length > 0:
                tampilkan tabel transaksi.

                Jika transactions.length === 0:
                tampilkan No Transactions Yet.
            ======================================== */}

            {transactions.length > 0 ? (
              <div className="overflow-x-auto">
                <table className="mt-4 w-full min-w-[440px] text-left text-xs">
                  <thead>
                    <tr className="border-b border-[#E4EBF8] text-[10px] text-[#8293B5]">
                      <th className="py-3">DATE</th>
                      <th>EVENT & CUSTOMER</th>
                      <th>AMOUNT</th>
                      <th>STATUS</th>
                    </tr>
                  </thead>

                  <tbody>
                    {transactions.slice(0, 5).map((transaction) => (
                      <tr
                        key={transaction.id}
                        className="border-b border-[#E4EBF8]"
                      >
                        <td className="py-4 text-[#8293B5]">
                          {transaction.date}
                        </td>

                        <td>
                          <strong className="block">{transaction.event}</strong>

                          <span className="text-[#8293B5]">
                            {transaction.customer}
                          </span>
                        </td>

                        <td className="font-semibold">
                          {rupiah(transaction.amount)}
                        </td>

                        <td>
                          <span
                            className={`rounded-full px-2 py-1 text-[10px] font-bold ${
                              transaction.status === 'PAID'
                                ? 'bg-green-100 text-green-700'
                                : transaction.status === 'WAITING'
                                  ? 'bg-amber-100 text-amber-700'
                                  : 'bg-red-100 text-red-600'
                            }`}
                          >
                            {transaction.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <EmptyState
                icon={CreditCard}
                title="No Transactions Yet"
                description="Recent ticket transactions will be listed here."
              />
            )}
          </Panel>
        </div>

        {/* ========================================
            RECENT EVENTS
        ======================================== */}

        <div className="xl:col-span-6">
          <Panel
            title="Recent Events"
            description="Your latest created events."
            href="/organizer/events"
          >
            {/* ========================================
                CONDITIONAL RENDERING #3

                Jika events.length > 0:
                tampilkan daftar event.

                Jika events.length === 0:
                tampilkan No Events Yet.
            ======================================== */}

            {events.length > 0 ? (
              <div className="divide-y divide-[#E4EBF8]">
                {events.slice(0, 4).map((event) => (
                  <div
                    key={event.id}
                    className="flex items-center justify-between gap-4 py-4"
                  >
                    <div>
                      <p className="text-[13px] font-bold">{event.title}</p>

                      <p className="mt-1 text-[11px] text-[#8293B5]">
                        {event.date} · {event.location}
                      </p>
                    </div>

                    <span className="rounded-full bg-[#E8F8EF] px-3 py-1 text-[10px] font-bold text-[#009B68]">
                      {event.status}
                    </span>
                  </div>
                ))}
              </div>
            ) : (
              <EmptyState
                icon={CalendarDays}
                title="No Events Yet"
                description="Your recently created events will appear here."
              />
            )}
          </Panel>
        </div>

        {/* ========================================
            ATTENDEE LIST
        ======================================== */}

        <div className="xl:col-span-6">
          <Panel
            title="Attendee List (Latest)"
            description="Recent attendees for your events."
            href="/organizer/attendees"
          >
            {/* ========================================
                CONDITIONAL RENDERING #4

                Jika attendees.length > 0:
                tampilkan tabel attendee.

                Jika attendees.length === 0:
                tampilkan No Attendees Yet.
            ======================================== */}

            {attendees.length > 0 ? (
              <div className="overflow-x-auto">
                <table className="mt-4 w-full min-w-[430px] text-left text-xs">
                  <thead>
                    <tr className="border-b border-[#E4EBF8] text-[10px] text-[#8293B5]">
                      <th className="py-3">NAME</th>
                      <th>EVENT</th>
                      <th>TICKET QTY</th>
                      <th className="text-right">TOTAL PRICE PAID</th>
                    </tr>
                  </thead>

                  <tbody>
                    {attendees.slice(0, 5).map((attendee) => (
                      <tr
                        key={attendee.id}
                        className="border-b border-[#E4EBF8]"
                      >
                        <td className="py-4 font-bold">{attendee.name}</td>

                        <td className="text-[#52688C]">{attendee.event}</td>

                        <td>
                          {attendee.quantity} ticket
                          {attendee.quantity !== 1 ? 's' : ''}
                        </td>

                        <td className="text-right font-bold">
                          {rupiah(attendee.totalPaid)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>

                <p className="mt-4 text-right text-[11px] text-[#8293B5]">
                  Showing attendees from paid transactions only.
                </p>
              </div>
            ) : (
              <EmptyState
                icon={UsersRound}
                title="No Attendees Yet"
                description="Attendees with confirmed ticket purchases will be shown here."
              />
            )}
          </Panel>
        </div>
      </div>
    </div>
  );
}
