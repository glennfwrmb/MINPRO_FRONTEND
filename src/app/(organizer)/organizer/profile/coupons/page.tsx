'use client';

import { useEffect, useMemo, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  CirclePlus,
  Moon,
  Mountain,
  Pencil,
  PersonStanding,
  Search,
  Ticket,
  Trash2,
  X,
} from 'lucide-react';

type VoucherStatus =
  | 'ACTIVE'
  | 'SCHEDULED'
  | 'FULLY REDEEMED'
  | 'EXPIRED'
  | 'INACTIVE';

type Filter = 'ALL' | 'ACTIVE' | 'EXPIRED';

type VoucherIcon = 'runner' | 'mountain' | 'moon';

type Voucher = {
  id: string;
  eventId: string;
  eventName: string;
  category: string;
  icon: VoucherIcon;
  code: string;
  discount: number;
  quota: number;
  used: number;
  startDate: string;
  endDate: string;
  isActive: boolean;
  demoStatus?: VoucherStatus;
};

type VoucherForm = {
  eventId: string;
  code: string;
  discount: string;
  quota: string;
  startDate: string;
  endDate: string;
  isActive: boolean;
};

const initialVouchers: Voucher[] = [
  {
    id: '1',
    eventId: 'event-1',
    eventName: 'Jakarta City Marathon 2025',
    category: 'Running & Marathon',
    icon: 'runner',
    code: 'JKTRUN20',
    discount: 20,
    quota: 100,
    used: 85,
    startDate: '2025-01-10',
    endDate: '2025-02-28',
    isActive: true,
    demoStatus: 'ACTIVE',
  },
  {
    id: '2',
    eventId: 'event-2',
    eventName: 'Mount Rinjani Trail 50K',
    category: 'Trail Running',
    icon: 'mountain',
    code: 'RINJANI15',
    discount: 15,
    quota: 150,
    used: 150,
    startDate: '2024-12-01',
    endDate: '2025-01-15',
    isActive: true,
    demoStatus: 'FULLY REDEEMED',
  },
  {
    id: '3',
    eventId: 'event-3',
    eventName: 'Bali Twilight 10K Run',
    category: 'Fun Run & 10K',
    icon: 'moon',
    code: 'TWILIGHT25',
    discount: 25,
    quota: 100,
    used: 0,
    startDate: '2025-03-01',
    endDate: '2025-04-15',
    isActive: true,
    demoStatus: 'SCHEDULED',
  },
  {
    id: '4',
    eventId: 'event-4',
    eventName: 'Borobudur Heritage Run',
    category: 'Half Marathon',
    icon: 'runner',
    code: 'HERITAGE10',
    discount: 10,
    quota: 50,
    used: 42,
    startDate: '2025-01-15',
    endDate: '2025-02-20',
    isActive: true,
    demoStatus: 'ACTIVE',
  },
];

const emptyForm: VoucherForm = {
  eventId: '',
  code: '',
  discount: '',
  quota: '',
  startDate: '',
  endDate: '',
  isActive: true,
};

const ITEMS_PER_PAGE = 5;

function getStatus(voucher: Voucher): VoucherStatus {
  // Data awal mengikuti status pada desain Stitch.
  if (voucher.demoStatus) {
    return voucher.demoStatus;
  }

  if (!voucher.isActive) {
    return 'INACTIVE';
  }

  const today = new Date().toISOString().slice(0, 10);

  if (voucher.endDate < today) {
    return 'EXPIRED';
  }

  if (voucher.startDate > today) {
    return 'SCHEDULED';
  }

  if (voucher.used >= voucher.quota) {
    return 'FULLY REDEEMED';
  }

  return 'ACTIVE';
}

function formatDate(date: string): string {
  if (!date) return '-';

  const [year, month, day] = date.split('-');

  const months = [
    'Jan',
    'Feb',
    'Mar',
    'Apr',
    'May',
    'Jun',
    'Jul',
    'Aug',
    'Sep',
    'Oct',
    'Nov',
    'Dec',
  ];

  return `${day} ${months[Number(month) - 1]} ${year}`;
}

function EventIcon({ icon }: { icon: VoucherIcon }) {
  if (icon === 'mountain') {
    return <Mountain size={19} strokeWidth={1.8} />;
  }

  if (icon === 'moon') {
    return <Moon size={19} strokeWidth={1.8} />;
  }

  return <PersonStanding size={19} strokeWidth={1.8} />;
}

function StatusBadge({ status }: { status: VoucherStatus }) {
  const styles: Record<VoucherStatus, string> = {
    ACTIVE: 'bg-[#E8FAF1] text-[#009E71]',
    SCHEDULED: 'bg-[#EAF2FF] text-[#2563FF]',
    'FULLY REDEEMED': 'bg-[#F0F4FA] text-[#60718D]',
    EXPIRED: 'bg-[#FFF0EF] text-[#E14A4A]',
    INACTIVE: 'bg-[#F0F4FA] text-[#60718D]',
  };

  const dotStyles: Record<VoucherStatus, string> = {
    ACTIVE: 'bg-[#10B981]',
    SCHEDULED: 'bg-[#3B82F6]',
    'FULLY REDEEMED': 'bg-[#94A3B8]',
    EXPIRED: 'bg-[#EF4444]',
    INACTIVE: 'bg-[#94A3B8]',
  };

  return (
    <span
      className={`inline-flex items-center gap-[7px] whitespace-nowrap rounded-full px-[12px] py-[7px] text-[11px] font-semibold ${styles[status]}`}
    >
      <span className={`h-[6px] w-[6px] rounded-full ${dotStyles[status]}`} />
      {status}
    </span>
  );
}

export default function OrganizerCouponsPage() {
  const [vouchers, setVouchers] = useState<Voucher[]>(initialVouchers);

  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState<Filter>('ALL');
  const [page, setPage] = useState(1);

  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [deleteId, setDeleteId] = useState<string | null>(null);

  const [form, setForm] = useState<VoucherForm>(emptyForm);
  const [error, setError] = useState('');
  const [toast, setToast] = useState('');

  const events = useMemo(() => {
    const unique = new Map<
      string,
      {
        id: string;
        name: string;
        category: string;
        icon: VoucherIcon;
      }
    >();

    initialVouchers.forEach((voucher) => {
      unique.set(voucher.eventId, {
        id: voucher.eventId,
        name: voucher.eventName,
        category: voucher.category,
        icon: voucher.icon,
      });
    });

    return Array.from(unique.values());
  }, []);

  const counts = useMemo(
    () => ({
      ALL: vouchers.length,
      ACTIVE: vouchers.filter((voucher) => getStatus(voucher) === 'ACTIVE')
        .length,
      EXPIRED: vouchers.filter((voucher) => getStatus(voucher) === 'EXPIRED')
        .length,
    }),
    [vouchers],
  );

  const filtered = useMemo(() => {
    const keyword = search.trim().toLowerCase();

    return vouchers.filter((voucher) => {
      const matchesSearch =
        voucher.eventName.toLowerCase().includes(keyword) ||
        voucher.code.toLowerCase().includes(keyword);

      const matchesFilter = filter === 'ALL' || getStatus(voucher) === filter;

      return matchesSearch && matchesFilter;
    });
  }, [vouchers, search, filter]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / ITEMS_PER_PAGE));

  const currentPage = Math.min(page, totalPages);

  const paginated = filtered.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE,
  );

  const startItem =
    filtered.length === 0 ? 0 : (currentPage - 1) * ITEMS_PER_PAGE + 1;

  const endItem = Math.min(currentPage * ITEMS_PER_PAGE, filtered.length);

  useEffect(() => {
    if (!toast) return;

    const timeout = window.setTimeout(() => {
      setToast('');
    }, 3000);

    return () => window.clearTimeout(timeout);
  }, [toast]);

  function updateForm<K extends keyof VoucherForm>(
    field: K,
    value: VoucherForm[K],
  ) {
    setForm((previous) => ({
      ...previous,
      [field]: value,
    }));

    setError('');
  }

  function openCreateModal() {
    setEditingId(null);
    setForm(emptyForm);
    setError('');
    setModalOpen(true);
  }

  function openEditModal(voucher: Voucher) {
    setEditingId(voucher.id);

    setForm({
      eventId: voucher.eventId,
      code: voucher.code,
      discount: String(voucher.discount),
      quota: String(voucher.quota),
      startDate: voucher.startDate,
      endDate: voucher.endDate,
      isActive: voucher.isActive,
    });

    setError('');
    setModalOpen(true);
  }

  function closeModal() {
    setModalOpen(false);
    setEditingId(null);
    setError('');
  }

  function saveVoucher() {
    const discount = Number(form.discount);
    const quota = Number(form.quota);

    if (
      !form.eventId ||
      !form.code.trim() ||
      !form.discount ||
      !form.quota ||
      !form.startDate ||
      !form.endDate
    ) {
      setError('Please complete all required fields.');
      return;
    }

    if (!Number.isFinite(discount) || discount <= 0 || discount > 100) {
      setError('Discount must be between 1 and 100.');
      return;
    }

    if (!Number.isInteger(quota) || quota <= 0) {
      setError('Voucher quota must be a positive integer.');
      return;
    }

    if (form.endDate < form.startDate) {
      setError('End date cannot be earlier than start date.');
      return;
    }

    const code = form.code.trim().toUpperCase();

    const duplicate = vouchers.some(
      (voucher) =>
        voucher.eventId === form.eventId &&
        voucher.code.toUpperCase() === code &&
        voucher.id !== editingId,
    );

    if (duplicate) {
      setError('This voucher code already exists for this event.');
      return;
    }

    const selectedEvent = events.find((event) => event.id === form.eventId);

    if (!selectedEvent) {
      setError('Please select a valid event.');
      return;
    }

    if (editingId) {
      const original = vouchers.find((voucher) => voucher.id === editingId);

      if (original && quota < original.used) {
        setError('Voucher quota cannot be lower than the number already used.');
        return;
      }

      setVouchers((previous) =>
        previous.map((voucher) =>
          voucher.id === editingId
            ? {
                ...voucher,
                eventId: selectedEvent.id,
                eventName: selectedEvent.name,
                category: selectedEvent.category,
                icon: selectedEvent.icon,
                code,
                discount,
                quota,
                startDate: form.startDate,
                endDate: form.endDate,
                isActive: form.isActive,
                demoStatus: undefined,
              }
            : voucher,
        ),
      );

      setToast('Event voucher updated successfully.');
    } else {
      const newVoucher: Voucher = {
        id: crypto.randomUUID(),
        eventId: selectedEvent.id,
        eventName: selectedEvent.name,
        category: selectedEvent.category,
        icon: selectedEvent.icon,
        code,
        discount,
        quota,
        used: 0,
        startDate: form.startDate,
        endDate: form.endDate,
        isActive: form.isActive,
      };

      setVouchers((previous) => [...previous, newVoucher]);
      setToast('Event voucher created successfully.');
    }

    setFilter('ALL');
    setSearch('');
    setPage(1);
    closeModal();
  }

  function confirmDelete() {
    if (!deleteId) return;

    setVouchers((previous) =>
      previous.filter((voucher) => voucher.id !== deleteId),
    );

    setDeleteId(null);
    setPage(1);
    setToast('Event voucher deleted successfully.');
  }

  return (
    <main className="min-h-screen bg-[#F6F8FF] px-4 py-[32px] font-['Plus_Jakarta_Sans',sans-serif] text-[#071B3A] sm:px-6 lg:px-[32px]">
      <section className="mx-auto w-full max-w-[1408px] rounded-[14px] border border-[#DFE7F5] bg-white px-4 py-[26px] shadow-[0_2px_8px_rgba(6,27,58,0.03)] sm:px-[26px]">
        {/* Header */}
        <div className="flex flex-col justify-between gap-5 border-b border-[#E8EDF6] pb-[26px] lg:flex-row lg:items-center">
          <div className="flex items-center gap-[16px]">
            <div className="flex h-[68px] w-[68px] shrink-0 items-center justify-center rounded-[13px] bg-[#EEF3FF] text-[#2563FF]">
              <Ticket size={29} strokeWidth={1.8} />
            </div>

            <div>
              <div className="flex flex-wrap items-center gap-[10px]">
                <h2 className="text-[23px] font-bold tracking-[-0.7px]">
                  Event Vouchers
                </h2>

                <span className="rounded-full bg-[#EAF1FF] px-[12px] py-[5px] text-[10px] font-semibold tracking-[0.1px] text-[#244777]">
                  ORGANIZER CREATED
                </span>
              </div>

              <p className="mt-[3px] text-[14px] text-[#60779A]">
                Create and manage discount vouchers for events organized by your
                organization.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={openCreateModal}
            className="inline-flex h-[48px] shrink-0 items-center justify-center gap-[10px] rounded-[10px] bg-[#071B3A] px-[20px] text-[12px] font-bold text-white shadow-[0_2px_4px_rgba(0,0,0,0.08)] transition hover:bg-[#102B54]"
          >
            <CirclePlus size={18} />
            Create Event Voucher
          </button>
        </div>

        {/* Search and filters */}
        <div className="my-[26px] flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
          <div className="flex h-[48px] w-full items-center gap-[12px] rounded-[10px] border border-[#DFE8F7] bg-[#F0F4FC] px-[16px] lg:max-w-[516px]">
            <Search size={19} className="shrink-0 text-[#94A3B8]" />

            <input
              type="text"
              value={search}
              onChange={(event) => {
                setSearch(event.target.value);
                setPage(1);
              }}
              placeholder="Search event name or voucher code..."
              className="h-full w-full min-w-0 bg-transparent text-[13px] text-[#071B3A] outline-none placeholder:text-[#94A3B8]"
            />
          </div>

          <div className="flex flex-wrap items-center gap-[6px]">
            {(
              [
                { key: 'ALL', label: 'All' },
                { key: 'ACTIVE', label: 'Active' },
                { key: 'EXPIRED', label: 'Expired' },
              ] as const
            ).map((item) => (
              <button
                key={item.key}
                type="button"
                onClick={() => {
                  setFilter(item.key);
                  setPage(1);
                }}
                className={`h-[39px] rounded-[10px] px-[14px] text-[12px] font-semibold transition ${
                  filter === item.key
                    ? 'bg-[#071B3A] text-white'
                    : 'bg-[#F0F4FC] text-[#344B70] hover:bg-[#E6ECF7]'
                }`}
              >
                {item.label}
                {item.key !== 'EXPIRED' ? ` (${counts[item.key]})` : ''}
              </button>
            ))}
          </div>
        </div>

        {/* Voucher table */}
        <div className="overflow-x-auto rounded-[11px] border border-[#E4EBF5]">
          <table className="w-full min-w-[1050px] border-collapse text-left">
            <thead className="bg-[#F5F8FC]">
              <tr className="h-[51px] text-[10px] font-bold text-[#071B3A]">
                <th className="w-[24%] px-[17px]">ASSOCIATED EVENT</th>
                <th className="w-[14%] px-[12px]">VOUCHER CODE</th>
                <th className="w-[9%] px-[12px] text-center">DISCOUNT %</th>
                <th className="w-[15%] px-[12px]">QUOTA (USED/TOTAL)</th>
                <th className="w-[19%] px-[12px]">START & END DATE</th>
                <th className="w-[12%] px-[12px] text-center">STATUS</th>
                <th className="w-[7%] px-[12px] text-center">ACTIONS</th>
              </tr>
            </thead>

            <tbody>
              {paginated.map((voucher) => {
                const status = getStatus(voucher);

                const percentage =
                  voucher.quota > 0
                    ? Math.min(
                        100,
                        Math.round((voucher.used / voucher.quota) * 100),
                      )
                    : 0;

                return (
                  <tr
                    key={voucher.id}
                    className="h-[84px] border-t border-[#E8EDF6] bg-white"
                  >
                    <td className="px-[17px] py-[13px]">
                      <div className="flex items-center gap-[13px]">
                        <div className="flex h-[41px] w-[41px] shrink-0 items-center justify-center rounded-[10px] bg-[#EEF4FF] text-[#2563FF]">
                          <EventIcon icon={voucher.icon} />
                        </div>

                        <div className="min-w-0">
                          <p className="text-[12px] font-bold leading-[18px] text-[#071B3A]">
                            {voucher.eventName}
                          </p>
                          <p className="mt-[2px] text-[10px] text-[#7B8DA9]">
                            {voucher.category}
                          </p>
                        </div>
                      </div>
                    </td>

                    <td className="px-[12px]">
                      <span className="inline-block rounded-[6px] bg-[#EDF3FC] px-[10px] py-[7px] font-mono text-[10px] font-bold tracking-[0.3px] text-[#244777]">
                        {voucher.code}
                      </span>
                    </td>

                    <td className="px-[12px] text-center text-[13px] font-bold">
                      {voucher.discount}%
                    </td>

                    <td className="px-[12px]">
                      <div className="w-full max-w-[156px]">
                        <div className="mb-[7px] flex items-center justify-between text-[11px]">
                          <span>
                            <strong>{voucher.used}</strong>
                            <span className="text-[#7185A5]">
                              /{voucher.quota}
                            </span>
                          </span>

                          <span className="text-[#7185A5]">{percentage}%</span>
                        </div>

                        <div className="h-[5px] w-full overflow-hidden rounded-full bg-[#E4EBF7]">
                          <div
                            className={`h-full rounded-full ${
                              status === 'FULLY REDEEMED'
                                ? 'bg-[#94A3B8]'
                                : 'bg-[#071B3A]'
                            }`}
                            style={{
                              width: `${percentage}%`,
                            }}
                          />
                        </div>
                      </div>
                    </td>

                    <td className="whitespace-nowrap px-[12px] text-[11px] text-[#7185A5]">
                      {formatDate(voucher.startDate)} -{' '}
                      {formatDate(voucher.endDate)}
                    </td>

                    <td className="px-[12px] text-center">
                      <StatusBadge status={status} />
                    </td>

                    <td className="px-[12px]">
                      <div className="flex items-center justify-center gap-[8px]">
                        <button
                          type="button"
                          onClick={() => openEditModal(voucher)}
                          aria-label={`Edit ${voucher.code}`}
                          className="flex h-[35px] w-[35px] items-center justify-center rounded-[9px] bg-[#EEF3FF] text-[#2563FF] transition hover:bg-[#E0E9FF]"
                        >
                          <Pencil size={17} />
                        </button>

                        <button
                          type="button"
                          onClick={() => setDeleteId(voucher.id)}
                          aria-label={`Delete ${voucher.code}`}
                          className="flex h-[35px] w-[35px] items-center justify-center rounded-[9px] bg-[#FFF0F0] text-[#FF3B4F] transition hover:bg-[#FFE2E2]"
                        >
                          <Trash2 size={17} />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}

              {paginated.length === 0 && (
                <tr>
                  <td colSpan={7} className="px-6 py-16 text-center">
                    <div className="flex flex-col items-center">
                      <div className="mb-4 flex h-[60px] w-[60px] items-center justify-center rounded-full bg-[#EEF3FF] text-[#7185A5]">
                        <Ticket size={26} />
                      </div>

                      <h3 className="text-[16px] font-bold">
                        No Event Vouchers Found
                      </h3>

                      <p className="mt-2 text-[13px] text-[#7185A5]">
                        No vouchers match your current search or filter.
                      </p>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="mt-[26px] flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <p className="text-[12px] text-[#7185A5]">
            {search || filter !== 'ALL'
              ? `Showing ${startItem}–${endItem} of ${filtered.length} event vouchers`
              : `Showing ${filtered.length} of ${vouchers.length} event vouchers`}
          </p>

          <div className="flex items-center gap-[8px]">
            <button
              type="button"
              disabled={currentPage === 1}
              onClick={() => setPage(currentPage - 1)}
              aria-label="Previous page"
              className="flex h-[38px] w-[38px] items-center justify-center rounded-[10px] bg-[#F7F9FC] text-[#94A3B8] disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ChevronLeft size={17} />
            </button>

            {Array.from({ length: totalPages }, (_, index) => index + 1).map(
              (number) => (
                <button
                  key={number}
                  type="button"
                  onClick={() => setPage(number)}
                  className={`h-[38px] min-w-[38px] rounded-[10px] px-[10px] text-[12px] font-bold ${
                    currentPage === number
                      ? 'bg-[#071B3A] text-white'
                      : 'bg-[#F7F9FC] text-[#7185A5]'
                  }`}
                >
                  {number}
                </button>
              ),
            )}

            <button
              type="button"
              disabled={currentPage === totalPages}
              onClick={() => setPage(currentPage + 1)}
              aria-label="Next page"
              className="flex h-[38px] w-[38px] items-center justify-center rounded-[10px] bg-[#F7F9FC] text-[#94A3B8] disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ChevronRight size={17} />
            </button>
          </div>
        </div>
      </section>

      {/* Create / Edit modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-[#071B3A]/50 px-4 py-8">
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="voucher-modal-title"
            className="my-auto w-full max-w-[600px] overflow-hidden rounded-[17px] bg-white shadow-[0_20px_70px_rgba(0,0,0,0.15)]"
          >
            <div className="flex items-start justify-between border-b border-[#E8EDF6] px-[25px] py-[23px]">
              <div>
                <h2 id="voucher-modal-title" className="text-[21px] font-bold">
                  {editingId ? 'Edit Event Voucher' : 'Create Event Voucher'}
                </h2>

                <p className="mt-[5px] text-[13px] text-[#7185A5]">
                  Configure a discount voucher for your event.
                </p>
              </div>

              <button
                type="button"
                onClick={closeModal}
                aria-label="Close modal"
                className="text-[#7185A5] hover:text-[#071B3A]"
              >
                <X size={21} />
              </button>
            </div>

            <form
              onSubmit={(event) => {
                event.preventDefault();
                saveVoucher();
              }}
            >
              <div className="max-h-[65vh] space-y-[19px] overflow-y-auto px-[25px] py-[23px]">
                <div>
                  <label
                    htmlFor="voucher-event"
                    className="mb-[9px] block text-[13px] font-bold"
                  >
                    Associated Event
                  </label>

                  <select
                    id="voucher-event"
                    value={form.eventId}
                    onChange={(event) =>
                      updateForm('eventId', event.target.value)
                    }
                    className="h-[47px] w-full rounded-[9px] border border-[#D9E3F3] bg-white px-[13px] text-[13px] outline-none focus:border-[#2563FF]"
                  >
                    <option value="">Select an event</option>

                    {events.map((event) => (
                      <option key={event.id} value={event.id}>
                        {event.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="voucher-code"
                    className="mb-[9px] block text-[13px] font-bold"
                  >
                    Voucher Code
                  </label>

                  <input
                    id="voucher-code"
                    type="text"
                    value={form.code}
                    onChange={(event) =>
                      updateForm('code', event.target.value.toUpperCase())
                    }
                    placeholder="e.g. JKTRUN20"
                    maxLength={50}
                    className="h-[47px] w-full rounded-[9px] border border-[#D9E3F3] px-[13px] text-[13px] outline-none placeholder:text-[#94A3B8] focus:border-[#2563FF]"
                  />
                </div>

                <div className="grid grid-cols-1 gap-[16px] sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="voucher-discount"
                      className="mb-[9px] block text-[13px] font-bold"
                    >
                      Discount (%)
                    </label>

                    <input
                      id="voucher-discount"
                      type="number"
                      min={1}
                      max={100}
                      value={form.discount}
                      onChange={(event) =>
                        updateForm('discount', event.target.value)
                      }
                      className="h-[47px] w-full rounded-[9px] border border-[#D9E3F3] px-[13px] text-[13px] outline-none focus:border-[#2563FF]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="voucher-quota"
                      className="mb-[9px] block text-[13px] font-bold"
                    >
                      Voucher Quota
                    </label>

                    <input
                      id="voucher-quota"
                      type="number"
                      min={1}
                      step={1}
                      value={form.quota}
                      onChange={(event) =>
                        updateForm('quota', event.target.value)
                      }
                      className="h-[47px] w-full rounded-[9px] border border-[#D9E3F3] px-[13px] text-[13px] outline-none focus:border-[#2563FF]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-[16px] sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="voucher-start"
                      className="mb-[9px] block text-[13px] font-bold"
                    >
                      Start Date
                    </label>

                    <input
                      id="voucher-start"
                      type="date"
                      value={form.startDate}
                      onChange={(event) =>
                        updateForm('startDate', event.target.value)
                      }
                      className="h-[47px] w-full rounded-[9px] border border-[#D9E3F3] px-[13px] text-[13px] outline-none focus:border-[#2563FF]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="voucher-end"
                      className="mb-[9px] block text-[13px] font-bold"
                    >
                      End Date
                    </label>

                    <input
                      id="voucher-end"
                      type="date"
                      value={form.endDate}
                      onChange={(event) =>
                        updateForm('endDate', event.target.value)
                      }
                      className="h-[47px] w-full rounded-[9px] border border-[#D9E3F3] px-[13px] text-[13px] outline-none focus:border-[#2563FF]"
                    />
                  </div>
                </div>

                <label className="flex cursor-pointer items-center gap-[12px] rounded-[9px] bg-[#F5F8FD] px-[13px] py-[14px] text-[13px] font-semibold">
                  <input
                    type="checkbox"
                    checked={form.isActive}
                    onChange={(event) =>
                      updateForm('isActive', event.target.checked)
                    }
                    className="h-[17px] w-[17px] accent-[#071B3A]"
                  />
                  Voucher enabled
                </label>

                {error && (
                  <p
                    role="alert"
                    className="rounded-[8px] bg-[#FFF0F0] px-[12px] py-[10px] text-[12px] text-[#D93040]"
                  >
                    {error}
                  </p>
                )}
              </div>

              <div className="flex justify-end gap-[12px] border-t border-[#E8EDF6] px-[25px] py-[17px]">
                <button
                  type="button"
                  onClick={closeModal}
                  className="h-[46px] rounded-[9px] border border-[#D9E3F3] bg-white px-[22px] text-[13px] font-semibold text-[#344B70]"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="inline-flex h-[46px] items-center gap-[10px] rounded-[9px] bg-[#071B3A] px-[22px] text-[13px] font-bold text-white"
                >
                  <CirclePlus size={17} />
                  {editingId ? 'Save Changes' : 'Create Voucher'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete confirmation */}
      {deleteId && (
        <div className="fixed inset-0 z-[110] flex items-center justify-center bg-[#071B3A]/50 px-4">
          <div
            role="alertdialog"
            aria-modal="true"
            aria-labelledby="delete-voucher-title"
            className="w-full max-w-[440px] rounded-[16px] bg-white p-[26px] shadow-xl"
          >
            <div className="mb-[17px] flex h-[52px] w-[52px] items-center justify-center rounded-full bg-[#FFF0F0] text-[#EF4444]">
              <Trash2 size={24} />
            </div>

            <h2 id="delete-voucher-title" className="text-[20px] font-bold">
              Delete Event Voucher?
            </h2>

            <p className="mt-[9px] text-[13px] leading-[21px] text-[#7185A5]">
              Are you sure you want to delete this voucher? This action cannot
              be undone.
            </p>

            <div className="mt-[25px] flex justify-end gap-[10px]">
              <button
                type="button"
                onClick={() => setDeleteId(null)}
                className="h-[42px] rounded-[9px] border border-[#D9E3F3] px-[18px] text-[13px] font-semibold"
              >
                Cancel
              </button>

              <button
                type="button"
                onClick={confirmDelete}
                className="h-[42px] rounded-[9px] bg-[#EF4444] px-[18px] text-[13px] font-bold text-white"
              >
                Delete Voucher
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Toast */}
      {toast && (
        <div
          role="status"
          className="fixed bottom-[25px] right-[25px] z-[120] flex max-w-[calc(100vw-40px)] items-center gap-[15px] rounded-[10px] border border-[#DFE7F5] bg-white px-[18px] py-[14px] shadow-[0_8px_30px_rgba(7,27,58,0.12)]"
        >
          <span className="text-[12px] font-semibold">{toast}</span>

          <button
            type="button"
            onClick={() => setToast('')}
            aria-label="Dismiss notification"
            className="text-[#94A3B8]"
          >
            <X size={16} />
          </button>
        </div>
      )}
    </main>
  );
}
