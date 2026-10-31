'use client';

import { useMemo, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Search,
  Ticket,
  Zap,
  Timer,
  Mountain,
  CalendarDays,
} from 'lucide-react';

// =====================================================
// TYPES
// =====================================================

type EventStatus = 'Draft' | 'Published' | 'Completed' | 'Cancelled';

type EventItem = {
  id: string;
  title: string;
  category: string;
  date: string;
  time: string;
  price: number;
  sold: number;
  quota: number;
  status: EventStatus;
  refunded?: boolean;
  icon: 'zap' | 'timer' | 'ticket' | 'mountain';
};

type FilterStatus = 'All Events' | EventStatus;

// =====================================================
// EVENTS DATA
// Data awal kosong sesuai Empty State Figma.
// Nanti diganti dengan data API backend.
// =====================================================

const events: EventItem[] = [];

const filters: FilterStatus[] = [
  'All Events',
  'Draft',
  'Published',
  'Completed',
  'Cancelled',
];

const PAGE_SIZE = 4;

// =====================================================
// HELPERS
// =====================================================

function formatRupiah(amount: number) {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  })
    .format(amount)
    .replace('Rp', 'Rp ');
}

// =====================================================
// EVENT ICON
// Dipakai ketika data event tersedia.
// =====================================================

function EventIcon({ icon }: { icon: EventItem['icon'] }) {
  const iconClass = 'h-[17px] w-[17px] text-white';

  const backgrounds = {
    zap: 'bg-gradient-to-br from-[#273D50] to-[#E96527]',
    timer: 'bg-gradient-to-br from-[#FF8455] to-[#EF477E]',
    ticket: 'bg-gradient-to-br from-[#12385A] to-[#16B3D5]',
    mountain: 'bg-gradient-to-br from-[#546A95] to-[#9CA9C4]',
  };

  return (
    <div
      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-[10px] ${backgrounds[icon]}`}
    >
      {icon === 'zap' && <Zap className={iconClass} />}
      {icon === 'timer' && <Timer className={iconClass} />}
      {icon === 'ticket' && <Ticket className={iconClass} />}
      {icon === 'mountain' && <Mountain className={iconClass} />}
    </div>
  );
}

// =====================================================
// STATUS BADGE
// =====================================================

function StatusBadge({ status }: { status: EventStatus }) {
  const styles: Record<EventStatus, string> = {
    Published: 'border-[#B9E9D7] bg-[#EAFBF3] text-[#16986B]',
    Draft: 'border-[#FFDCC8] bg-[#FFF3EA] text-[#FE650E]',
    Completed: 'border-[#C9DBFF] bg-[#EDF4FF] text-[#3876EA]',
    Cancelled: 'border-[#FFC9C9] bg-[#FFEAEA] text-[#EB5151]',
  };

  return (
    <span
      className={`inline-flex items-center rounded-full border px-[10px] py-[4px] text-[11px] font-medium leading-[16px] ${styles[status]}`}
    >
      {status}
    </span>
  );
}

// =====================================================
// EVENTS EMPTY STATE
// Berdasarkan nilai Figma yang kamu upload.
// =====================================================

function EventsEmptyState({ isEmpty }: { isEmpty: boolean }) {
  return (
    <div className="flex min-h-[279.5px] w-full flex-col items-center justify-center bg-white text-center">
      {/* ============================================= */}
      {/* ICON WRAPPER                                 */}
      {/* Figma: W56 H72, padding-bottom 16px           */}
      {/* ============================================= */}

      <div className="flex h-[72px] w-[56px] shrink-0 items-start justify-center pb-[16px]">
        {/* BACKGROUND: W56 H56 R16 #EFF4FF */}

        <div className="flex h-[56px] w-[56px] items-center justify-center rounded-[16px] bg-[#EFF4FF]">
          {/* SVG: W28 H28 */}

          <div className="flex h-[28px] w-[28px] items-center justify-center">
            <CalendarDays
              size={28}
              strokeWidth={2.1}
              strokeLinecap="round"
              strokeLinejoin="round"
              className="text-[#0066FF]"
            />
          </div>
        </div>
      </div>

      <div className="flex min-h-[34px] flex-col items-center justify-start pb-[6px]">
        <h2 className="text-center text-[18px] leading-[28px] font-bold tracking-[0px] text-[#061B3A]">
          {isEmpty ? 'No Events Yet' : 'No Events Found'}
        </h2>
      </div>

      <div className="flex w-full max-w-[384px] flex-col items-center justify-center px-[2.66px] pt-[2.67px]">
        <p className="text-center text-[14px] leading-[22.8px] font-normal tracking-[0px] text-[#4D5E81]">
          {isEmpty
            ? "You haven't created any events yet. Create your first event to get started."
            : 'No events match your search or selected filter.'}
        </p>
      </div>
    </div>
  );
}

// =====================================================
// MAIN PAGE
// =====================================================

export default function MyEventsPage() {
  const [search, setSearch] = useState('');
  const [activeFilter, setActiveFilter] = useState<FilterStatus>('All Events');
  const [currentPage, setCurrentPage] = useState(1);

  // ===================================================
  // CONDITIONAL DATA: SEARCH + STATUS FILTER
  // ===================================================

  const filteredEvents = useMemo(() => {
    return events.filter((event) => {
      const matchesSearch = event.title
        .toLowerCase()
        .includes(search.trim().toLowerCase());

      const matchesStatus =
        activeFilter === 'All Events' || event.status === activeFilter;

      return matchesSearch && matchesStatus;
    });
  }, [search, activeFilter]);

  // ===================================================
  // PAGINATION
  // ===================================================

  const totalPages = Math.max(1, Math.ceil(filteredEvents.length / PAGE_SIZE));

  const safePage = Math.min(currentPage, totalPages);

  const startIndex = (safePage - 1) * PAGE_SIZE;

  const visibleEvents = filteredEvents.slice(
    startIndex,
    startIndex + PAGE_SIZE,
  );

  const firstItem = filteredEvents.length === 0 ? 0 : startIndex + 1;

  const lastItem = Math.min(startIndex + PAGE_SIZE, filteredEvents.length);

  function handleSearch(value: string) {
    setSearch(value);
    setCurrentPage(1);
  }

  function handleFilter(filter: FilterStatus) {
    setActiveFilter(filter);
    setCurrentPage(1);
  }

  function getFilterCount(filter: FilterStatus) {
    if (filter === 'All Events') {
      return events.length;
    }

    return events.filter((event) => event.status === filter).length;
  }

  return (
    <main className="w-full min-w-0 bg-[#F6F8FF] p-6 lg:p-8">
      {/* ============================================= */}
      {/* SECTION: EVENT MANAGEMENT CARD               */}
      {/* Navbar dan Sidebar ada di shared layout.     */}
      {/* ============================================= */}

      <section className="w-full overflow-hidden rounded-[12px] border border-[#E9EFFB] bg-white shadow-[0_2px_8px_rgba(6,27,58,0.03)]">
        {/* =========================================== */}
        {/* CARD HEADER                                 */}
        {/* =========================================== */}

        <div className="border-b border-[#E9EFFB] px-6 pt-6 pb-5">
          <div>
            <h1 className="text-[18px] leading-[26px] font-bold text-[#061B3A]">
              Event Management
            </h1>

            <p className="mt-1 text-[12px] leading-[18px] text-[#8290AB]">
              View, search, and manage your events.
            </p>
          </div>

          {/* ========================================= */}
          {/* SEARCH AND FILTER                         */}
          {/* ========================================= */}

          <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
            {/* SEARCH INPUT */}

            <div className="relative w-full sm:w-[300px]">
              <Search
                size={16}
                strokeWidth={1.8}
                className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-[#9BA9C4]"
              />

              <input
                type="text"
                value={search}
                onChange={(event) => handleSearch(event.target.value)}
                placeholder="Search event name..."
                aria-label="Search event name"
                className="h-[38px] w-full rounded-[9px] border border-[#E9EFFB] bg-[#F6F8FF] pr-3 pl-9 text-[12px] text-[#061B3A] outline-none placeholder:text-[#9BA9C4] focus:border-[#FE650E]"
              />
            </div>

            {/* FILTER TABS */}

            <div className="flex max-w-full items-center gap-1 overflow-x-auto rounded-[9px] border border-[#E9EFFB] bg-[#F6F8FF] p-1">
              {filters.map((filter) => {
                const isActive = activeFilter === filter;

                return (
                  <button
                    key={filter}
                    type="button"
                    onClick={() => handleFilter(filter)}
                    className={`flex shrink-0 items-center gap-[6px] rounded-[6px] px-[10px] py-[6px] text-[11px] leading-[16px] font-medium transition-colors ${
                      isActive
                        ? 'bg-white text-[#FE650E] shadow-[0_1px_3px_rgba(6,27,58,0.06)]'
                        : 'text-[#66799C] hover:bg-white/70'
                    }`}
                  >
                    <span>{filter}</span>

                    <span
                      className={`text-[10px] ${
                        isActive
                          ? 'text-[#FE650E]'
                          : filter === 'Published'
                            ? 'text-[#18A875]'
                            : filter === 'Cancelled'
                              ? 'text-[#F05252]'
                              : 'text-[#9BA9C4]'
                      }`}
                    >
                      {getFilterCount(filter)}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* =========================================== */}
        {/* CONDITIONAL RENDERING                      */}
        {/* =========================================== */}

        {visibleEvents.length > 0 ? (
          <>
            {/* ======================================= */}
            {/* EVENTS TABLE                           */}
            {/* Hanya muncul jika ada event.           */}
            {/* ======================================= */}

            <div className="w-full overflow-x-auto">
              <table className="w-full min-w-[850px] table-fixed border-collapse text-left">
                <colgroup>
                  <col className="w-[36%]" />
                  <col className="w-[18%]" />
                  <col className="w-[15%]" />
                  <col className="w-[19%]" />
                  <col className="w-[12%]" />
                </colgroup>

                {/* TABLE HEADER */}

                <thead className="bg-[#FAFBFE]">
                  <tr className="border-b border-[#E9EFFB] text-[10px] leading-[16px] font-semibold text-[#9BA9C4]">
                    <th className="px-6 py-3 font-semibold">EVENT</th>

                    <th className="px-3 py-3 font-semibold">DATE & TIME</th>

                    <th className="px-3 py-3 font-semibold">TICKET PRICE</th>

                    <th className="px-3 py-3 font-semibold">TICKETS SOLD</th>

                    <th className="px-3 py-3 text-center font-semibold">
                      STATUS
                    </th>
                  </tr>
                </thead>

                {/* TABLE BODY */}

                <tbody>
                  {visibleEvents.map((event) => {
                    const percentage =
                      event.quota > 0
                        ? Math.round((event.sold / event.quota) * 100)
                        : 0;

                    const progressColor =
                      event.status === 'Cancelled'
                        ? 'bg-[#F05252]'
                        : event.status === 'Completed'
                          ? 'bg-[#3876EA]'
                          : 'bg-[#18A875]';

                    return (
                      <tr
                        key={event.id}
                        className="border-b border-[#E9EFFB] last:border-b-0"
                      >
                        {/* EVENT NAME */}

                        <td className="px-6 py-4">
                          <div className="flex min-w-0 items-center gap-3">
                            <EventIcon icon={event.icon} />

                            <div className="min-w-0 flex-1">
                              <p className="truncate text-[12px] leading-[18px] font-bold text-[#061B3A]">
                                {event.title}
                              </p>

                              <p className="mt-[2px] truncate text-[10px] leading-[15px] text-[#9BA9C4]">
                                {event.category}
                              </p>
                            </div>
                          </div>
                        </td>

                        {/* DATE & TIME */}

                        <td className="px-3 py-4">
                          <p className="text-[11px] leading-[17px] font-medium text-[#66799C]">
                            {event.date}
                          </p>

                          <p className="mt-[2px] text-[10px] leading-[15px] text-[#9BA9C4]">
                            {event.time}
                          </p>
                        </td>

                        {/* TICKET PRICE */}

                        <td className="px-3 py-4">
                          <span className="text-[12px] leading-[18px] font-bold text-[#061B3A]">
                            {formatRupiah(event.price)}
                          </span>
                        </td>

                        {/* TICKETS SOLD */}

                        <td className="px-3 py-4">
                          <div>
                            <p className="whitespace-nowrap text-[11px] leading-[17px] font-semibold text-[#061B3A]">
                              {event.sold.toLocaleString('id-ID')}
                              {' / '}
                              {event.quota.toLocaleString('id-ID')}{' '}
                              {event.refunded ? (
                                <span className="text-[#F05252]">
                                  (Refunded)
                                </span>
                              ) : (
                                <span
                                  className={
                                    event.status === 'Published'
                                      ? 'text-[#18A875]'
                                      : event.status === 'Completed'
                                        ? 'text-[#3876EA]'
                                        : 'text-[#9BA9C4]'
                                  }
                                >
                                  ({percentage}%)
                                </span>
                              )}
                            </p>

                            <div className="mt-[6px] h-[5px] w-[105px] overflow-hidden rounded-full bg-[#E9EFFB]">
                              <div
                                className={`h-full rounded-full ${progressColor}`}
                                style={{
                                  width: `${Math.min(percentage, 100)}%`,
                                }}
                              />
                            </div>
                          </div>
                        </td>

                        {/* STATUS */}

                        <td className="px-3 py-4 text-center">
                          <StatusBadge status={event.status} />
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {/* ======================================= */}
            {/* PAGINATION                             */}
            {/* ======================================= */}

            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#E9EFFB] px-6 py-3">
              <p className="text-[12px] leading-[16px] text-[#66799C]">
                Showing{' '}
                <span className="font-semibold">
                  {firstItem}–{lastItem}
                </span>{' '}
                of{' '}
                <span className="font-semibold">{filteredEvents.length}</span>{' '}
                events
              </p>

              <div className="flex items-center gap-[8px]">
                {/* PREVIOUS */}

                <button
                  type="button"
                  disabled={safePage === 1}
                  onClick={() =>
                    setCurrentPage((page) => Math.max(1, page - 1))
                  }
                  className="flex h-[30px] items-center justify-center gap-[6px] rounded-[8px] border border-[#E9EFFB] bg-[#F6F8FF] px-[12px] py-[6px] text-[12px] leading-[16px] font-medium text-[#9BA9C4] disabled:cursor-not-allowed enabled:hover:bg-[#EDF4FF] enabled:hover:text-[#061B3A]"
                >
                  <ChevronLeft size={14} strokeWidth={1.17} />
                  <span>Previous</span>
                </button>

                {/* CURRENT PAGE */}

                <div className="flex h-[24px] min-w-[24px] items-center justify-center rounded-[8px] bg-[#FFF4EE] px-[10px] py-[4px] text-[12px] leading-[16px] font-bold text-[#FF6B1A]">
                  {safePage}
                </div>

                {/* NEXT */}

                <button
                  type="button"
                  disabled={safePage >= totalPages}
                  onClick={() =>
                    setCurrentPage((page) => Math.min(totalPages, page + 1))
                  }
                  className="flex h-[30px] items-center justify-center gap-[6px] rounded-[8px] border border-[#E9EFFB] bg-[#F6F8FF] px-[12px] py-[6px] text-[12px] leading-[16px] font-medium text-[#9BA9C4] disabled:cursor-not-allowed enabled:hover:bg-[#EDF4FF] enabled:hover:text-[#061B3A]"
                >
                  <span>Next</span>
                  <ChevronRight size={14} strokeWidth={1.17} />
                </button>
              </div>
            </div>
          </>
        ) : (
          /* ========================================= */
          /* FIGMA EMPTY STATE                        */
          /* ========================================= */

          <EventsEmptyState isEmpty={events.length === 0} />
        )}
      </section>
    </main>
  );
}
