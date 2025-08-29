import { useMemo, useState } from "react";
import {
  CalendarDays,
  CreditCard,
  DoorClosed,
  DoorOpen,
  Gauge,
  Home,
  LayoutDashboard,
  LogOut,
  PieChart,
  Search,
  Sparkles,
  Star,
  TrendingUp,
  User,
  Users,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

/**
 * Hotel Management Frontend – Admin Dashboard + Customer Booking Portal
 * Tech: React + Tailwind CSS + lucide-react + framer-motion (animations)
 * A single-file demo you can drop into your app.
 * - Default export <HotelApp/>
 * - No external state management required
 *
 * Branding: navy (blue-900) + gold (yellow-600) + soft gray panels
 */

// ---- Demo data ----
const demoRooms = [
  {
    id: "DLX-101",
    name: "Deluxe King Room",
    type: "Deluxe",
    price: 320,
    rating: 4.7,
    beds: 1,
    guests: 2,
    available: true,
    amenities: [
      "Free Wi‑Fi",
      "Breakfast",
      "City View",
      "Smart TV",
      "Air Conditioning",
    ],
    img: "https://images.unsplash.com/photo-1631049552057-403cdb8f0658?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTR8fGhvdGVsJTIwcm9vbXxlbnwwfHwwfHx8MA%3D%3D",
  },
  {
    id: "STE-204",
    name: "Executive Suite",
    type: "Suite",
    price: 520,
    rating: 4.9,
    beds: 1,
    guests: 3,
    available: true,
    amenities: [
      "Free Wi‑Fi",
      "Breakfast",
      "Ocean View",
      "Kitchenette",
      "Workspace",
    ],
    img: "https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8aG90ZWwlMjByb29tfGVufDB8fDB8fHww",
  },
  {
    id: "QDL-305",
    name: "Queen Deluxe Room",
    type: "Deluxe",
    price: 260,
    rating: 4.5,
    beds: 2,
    guests: 3,
    available: false,
    amenities: ["Free Wi‑Fi", "City View", "Smart TV", "Coffee Maker"],
    img: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8aG90ZWwlMjByb29tfGVufDB8fDB8fHww",
  },
  {
    id: "FAM-410",
    name: "Family Suite",
    type: "Suite",
    price: 430,
    rating: 4.6,
    beds: 3,
    guests: 5,
    available: true,
    amenities: [
      "Free Wi‑Fi",
      "Pool Access",
      "Kitchen",
      "Crib on Request",
      "Balcony",
    ],
    img: "https://media.istockphoto.com/id/1815808691/photo/luxury-bedroom-suite-in-resort-high-rise-hotel-with-cushion.webp?a=1&b=1&s=612x612&w=0&k=20&c=UZ72TuOX4FJrasB3Ft5K7Lqzj8r2gTQubccH2CDLg2w=",
  },
];

const demoGuests = [
  {
    id: "G-001",
    name: "Amira Bello",
    email: "amira.bello@example.com",
    phone: "+234 801 234 5678",
  },
  {
    id: "G-002",
    name: "David Obasi",
    email: "david.o@example.com",
    phone: "+234 809 555 1212",
  },
  {
    id: "G-003",
    name: "Chioma Okafor",
    email: "chioma.ok@example.com",
    phone: "+234 802 987 0000",
  },
  {
    id: "G-004",
    name: "Ibrahim Musa",
    email: "ibrahim.m@example.com",
    phone: "+234 705 888 4444",
  },
];

const demoBookings = [
  {
    id: "B-1001",
    guest: "Amira Bello",
    room: "DLX-101",
    checkIn: "2025-09-02",
    checkOut: "2025-09-05",
    status: "Confirmed",
    amount: 960,
  },
  {
    id: "B-1002",
    guest: "David Obasi",
    room: "QDL-305",
    checkIn: "2025-09-10",
    checkOut: "2025-09-12",
    status: "Pending",
    amount: 520,
  },
  {
    id: "B-1003",
    guest: "Chioma Okafor",
    room: "STE-204",
    checkIn: "2025-09-03",
    checkOut: "2025-09-07",
    status: "Checked‑in",
    amount: 2080,
  },
  {
    id: "B-1004",
    guest: "Ibrahim Musa",
    room: "FAM-410",
    checkIn: "2025-09-14",
    checkOut: "2025-09-18",
    status: "Cancelled",
    amount: 0,
  },
];

// ---- Helpers ----
const classNames = (...c) => c.filter(Boolean).join(" ");

function Chip({ children }) {
  return (
    <span className="inline-flex items-center rounded-full border border-yellow-500/30 bg-yellow-50 px-2 py-0.5 text-xs font-medium text-yellow-700">
      {children}
    </span>
  );
}

function StatCard({ icon: Icon, label, value, sub }) {
  return (
    <motion.div
      layout
      className="rounded-2xl bg-gray-50 p-5 shadow-sm ring-1 ring-gray-200"
    >
      <div className="flex items-center gap-3">
        <div className="rounded-xl bg-blue-900/90 p-3 text-white shadow">
          <Icon className="h-5 w-5" />
        </div>
        <div className="space-y-1">
          <p className="text-sm text-gray-500">{label}</p>
          <p className="text-2xl font-semibold text-blue-900">{value}</p>
          {sub && <p className="text-xs text-gray-500">{sub}</p>}
        </div>
      </div>
    </motion.div>
  );
}

// Simple monthly calendar (no external lib)
function AvailabilityCalendar({
  year,
  month,
  occupied = [1, 5, 8, 12, 18, 22, 25],
}) {
  const firstDay = new Date(year, month, 1);
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const start = firstDay.getDay(); // 0 Sun
  const days = Array.from({ length: start })
    .fill(null)
    .concat(Array.from({ length: daysInMonth }, (_, i) => i + 1));
  const rows = Math.ceil(days.length / 7);

  return (
    <div className="rounded-2xl bg-gray-50 p-4 shadow-sm ring-1 ring-gray-200">
      <div className="mb-3 flex items-center gap-2">
        <CalendarDays className="h-5 w-5 text-blue-900" />
        <h3 className="text-lg font-semibold text-blue-900">
          {firstDay.toLocaleString("default", { month: "long" })} {year}
        </h3>
      </div>
      <div className="grid grid-cols-7 gap-1 text-center text-xs text-gray-500">
        {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((d) => (
          <div key={d} className="py-2 font-medium">
            {d}
          </div>
        ))}
      </div>
      <div className="mt-1 grid grid-cols-7 gap-1">
        {Array.from({ length: rows * 7 }, (_, i) => days[i] ?? null).map(
          (d, idx) => {
            const isOccupied = d && occupied.includes(d);
            return (
              <div
                key={idx}
                className={classNames(
                  "aspect-square rounded-xl border text-sm flex items-center justify-center",
                  d ? "bg-white" : "bg-transparent border-transparent",
                  d &&
                    (isOccupied
                      ? "border-red-200 bg-red-50 text-red-700"
                      : "border-green-200 bg-green-50 text-green-700")
                )}
                title={d ? (isOccupied ? "Occupied" : "Available") : ""}
              >
                {d ?? ""}
              </div>
            );
          }
        )}
      </div>
      <div className="mt-3 flex items-center gap-3 text-xs text-gray-600">
        <div className="flex items-center gap-1">
          <span className="h-3 w-3 rounded bg-green-200" /> Available
        </div>
        <div className="flex items-center gap-1">
          <span className="h-3 w-3 rounded bg-red-200" /> Occupied
        </div>
      </div>
    </div>
  );
}

function Table({ columns, data, searchKey = "", onSearch }) {
  const filtered = useMemo(() => {
    if (!searchKey) return data;
    const q = searchKey.toLowerCase();
    return data.filter((row) =>
      Object.values(row).some((v) => String(v).toLowerCase().includes(q))
    );
  }, [data, searchKey]);

  return (
    <div className="rounded-2xl bg-gray-50 p-4 shadow-sm ring-1 ring-gray-200">
      <div className="mb-3 flex items-center gap-2">
        <div className="relative w-full max-w-xs">
          <Search className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
          <input
            className="w-full rounded-xl border border-gray-200 bg-white pl-9 pr-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-yellow-500"
            placeholder="Search..."
            value={searchKey}
            onChange={(e) => onSearch?.(e.target.value)}
          />
        </div>
      </div>
      <div className="overflow-x-auto">
        <table className="min-w-full text-left text-sm">
          <thead>
            <tr className="text-gray-500">
              {columns.map((c) => (
                <th
                  key={c.accessor}
                  className="border-b border-gray-200 px-4 py-2 font-medium"
                >
                  {c.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.map((row, i) => (
              <tr key={i} className="odd:bg-white even:bg-gray-100/60">
                {columns.map((c) => (
                  <td key={c.accessor} className="px-4 py-2 text-gray-700">
                    {row[c.accessor]}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function AdminDashboard() {
  const [guestSearch, setGuestSearch] = useState("");
  const [bookingSearch, setBookingSearch] = useState("");

  // Simple KPIs
  const totalBookings = demoBookings.length;
  const availableRooms = demoRooms.filter((r) => r.available).length;
  const occupancyRate = Math.round(
    ((demoRooms.length - availableRooms) / demoRooms.length) * 100
  );
  const revenue = demoBookings.reduce((sum, b) => sum + (b.amount || 0), 0);

  const navItems = [
    { icon: LayoutDashboard, label: "Dashboard", active: true },
    { icon: DoorOpen, label: "Bookings" },
    { icon: Users, label: "Guests" },
    { icon: DoorClosed, label: "Rooms" },
    { icon: Sparkles, label: "Housekeeping" },
    { icon: CreditCard, label: "Payments" },
    { icon: PieChart, label: "Reports" },
  ];

  const today = new Date();

  return (
    <div className="flex min-h-[720px] w-full overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-xl">
      {/* Sidebar */}
      <aside className="hidden w-64 flex-col border-r border-gray-200 bg-gray-50 p-4 md:flex">
        <div className="mb-6 flex items-center gap-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-900 text-white">
            <Home className="h-5 w-5" />
          </div>
          <div>
            <p className="text-sm font-semibold text-blue-900">kachi Hotel</p>
            <p className="text-xs text-gray-500">Admin Console</p>
          </div>
        </div>
        <nav className="space-y-1">
          {navItems.map((n) => (
            <button
              key={n.label}
              className={classNames(
                "flex w-full items-center gap-3 rounded-xl px-3 py-2 text-left text-sm",
                n.active
                  ? "bg-blue-900 text-white"
                  : "text-blue-900 hover:bg-blue-50"
              )}
            >
              <n.icon className="h-4 w-4" /> {n.label}
            </button>
          ))}
        </nav>
        <div className="mt-auto">
          <button className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl border border-gray-200 bg-white px-3 py-2 text-sm text-gray-700 hover:bg-gray-100">
            <LogOut className="h-4 w-4" /> Logout
          </button>
        </div>
      </aside>

      {/* Main */}
      <main className="flex-1">
        {/* Top Bar */}
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-gray-200 bg-white/80 px-4 py-3 backdrop-blur">
          <div className="flex items-center gap-3 md:hidden">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-900 text-white">
              <Home className="h-4 w-4" />
            </div>
            <p className="text-sm font-semibold text-blue-900">
                 Kachi Hotel • Admin
            </p>
          </div>
          <div className="hidden md:block" />
          <div className="flex items-center gap-3">
            <Chip>Today: {today.toLocaleDateString()}</Chip>
            <ProfileDropdown />
          </div>
        </div>

        {/* Dashboard content */}
        <div className="space-y-6 p-4 md:p-6">
          {/* KPIs */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <StatCard
              icon={Gauge}
              label="Total Bookings"
              value={totalBookings}
              sub="Last 30 days"
            />
            <StatCard
              icon={DoorOpen}
              label="Available Rooms"
              value={availableRooms}
              sub="Live"
            />
            <StatCard
              icon={TrendingUp}
              label="Occupancy Rate"
              value={`${occupancyRate}%`}
              sub="This week"
            />
            <StatCard
              icon={CreditCard}
              label="Revenue"
              value={`$${revenue.toLocaleString()}`}
              sub="This month"
            />
          </div>

          {/* Calendar + Quick stats */}
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
            <div className="lg:col-span-2">
              <AvailabilityCalendar
                year={today.getFullYear()}
                month={today.getMonth()}
              />
            </div>
            <div className="rounded-2xl bg-gradient-to-br from-yellow-50 to-white p-6 shadow-sm ring-1 ring-yellow-100">
              <h3 className="mb-3 text-lg font-semibold text-blue-900">
                Today’s Snapshot
              </h3>
              <ul className="space-y-3 text-sm text-gray-700">
                <li className="flex items-center justify-between">
                  <span>Check‑ins</span>
                  <span className="font-semibold">8</span>
                </li>
                <li className="flex items-center justify-between">
                  <span>Check‑outs</span>
                  <span className="font-semibold">5</span>
                </li>
                <li className="flex items-center justify-between">
                  <span>Pending Payments</span>
                  <span className="font-semibold">3</span>
                </li>
                <li className="flex items-center justify-between">
                  <span>Housekeeping Tasks</span>
                  <span className="font-semibold">12</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Tables */}
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
            <div>
              <h3 className="mb-2 flex items-center gap-2 text-lg font-semibold text-blue-900">
                <Users className="h-5 w-5" /> Guests
              </h3>
              <Table
                columns={[
                  { label: "ID", accessor: "id" },
                  { label: "Name", accessor: "name" },
                  { label: "Email", accessor: "email" },
                  { label: "Phone", accessor: "phone" },
                ]}
                data={demoGuests}
                searchKey={guestSearch}
                onSearch={setGuestSearch}
              />
            </div>
            <div>
              <h3 className="mb-2 flex items-center gap-2 text-lg font-semibold text-blue-900">
                <DoorOpen className="h-5 w-5" /> Bookings
              </h3>
              <Table
                columns={[
                  { label: "Booking #", accessor: "id" },
                  { label: "Guest", accessor: "guest" },
                  { label: "Room", accessor: "room" },
                  { label: "Check‑in", accessor: "checkIn" },
                  { label: "Check‑out", accessor: "checkOut" },
                  { label: "Status", accessor: "status" },
                  { label: "Amount", accessor: "amount" },
                ]}
                data={demoBookings}
                searchKey={bookingSearch}
                onSearch={setBookingSearch}
              />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

function ProfileDropdown() {
  const [open, setOpen] = useState(false);
  return (
    <div className="relative">
      <button
        onClick={() => setOpen((o) => !o)}
        className="flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-3 py-2 text-sm text-blue-900 hover:bg-gray-50"
      >
        <img
          src="https://images.unsplash.com/photo-1614436163996-25cee5f54290?q=80&w=256&auto=format&fit=crop"
          alt="profile"
          className="h-7 w-7 rounded-full object-cover"
        />
        <span className="hidden sm:block">Manager</span>
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            className="absolute right-0 mt-2 w-48 rounded-xl border border-gray-200 bg-white p-2 shadow-lg"
          >
            <div className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm text-gray-700 hover:bg-gray-50">
              <User className="h-4 w-4" /> Profile
            </div>
            <div className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm text-gray-700 hover:bg-gray-50">
              <SettingsIcon /> Settings
            </div>
            <div className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm text-red-600 hover:bg-red-50">
              <LogOut className="h-4 w-4" /> Logout
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function SettingsIcon(props) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="h-4 w-4"
      {...props}
    >
      <path
        d="M12 15.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7Z"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <path
        d="M19.4 15a1.9 1.9 0 0 0 .38 2.09l.06.06a2.3 2.3 0 1 1-3.25 3.25l-.06-.06A1.9 1.9 0 0 0 14 20.4a1.9 1.9 0 0 0-2.09.38l-.06.06a2.3 2.3 0 1 1-3.25-3.25l.06-.06A1.9 1.9 0 0 0 4.6 15a1.9 1.9 0 0 0-2.09-.38l-.06.06a2.3 2.3 0 1 1-3.25-3.25l.06-.06A1.9 1.9 0 0 0 3.6 8.6a1.9 1.9 0 0 0-.38-2.09l-.06-.06A2.3 2.3 0 1 1 6.4 3.2l.06.06A1.9 1.9 0 0 0 10 3.6c.52 0 1.02-.2 1.4-.58l.06-.06A2.3 2.3 0 1 1 14.7 6.2l-.06.06c-.38.38-.58.88-.58 1.4 0 .52.2 1.02.58 1.4l.06.06c.38.38.58.88.58 1.4 0 .52-.2 1.02-.58 1.4l-.06.06c-.38.38-.58.88-.58 1.4 0 .52.2 1.02.58 1.4l.06.06c.38.38.58.88.58 1.4Z"
        stroke="currentColor"
        strokeWidth="1.5"
      />
    </svg>
  );
}

// ---- Customer Booking Portal ----
function BookingPortal() {
  const [filters, setFilters] = useState({
    checkIn: "",
    checkOut: "",
    guests: 2,
    type: "All",
  });
  const [selectedRoom, setSelectedRoom] = useState(null);
  const [step, setStep] = useState(1); // 1: select, 2: info, 3: payment

  const visibleRooms = useMemo(() => {
    return demoRooms.filter((r) =>
      filters.type === "All" ? true : r.type === filters.type
    );
  }, [filters]);

  return (
    <div className="w-full overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-xl">
      {/* Hero */}
      <section className="relative h-[52vh] min-h-[360px] w-full">
        <img
          src="https://images.unsplash.com/photo-1455587734955-081b22074882?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8aG90ZWx8ZW58MHx8MHx8fDA%3D"
          className="absolute inset-0 h-full w-full object-cover"
          alt="Hotel Hero"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/30 to-black/10" />
        <div className="relative z-10 mx-auto flex h-full max-w-6xl flex-col items-center justify-center px-4 text-center text-white">
          <motion.h1
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-3 text-3xl font-semibold sm:text-4xl"
          >
            Welcome to Kachi Hotel
          </motion.h1>
          <p className="max-w-2xl text-sm text-white/90 sm:text-base">
            Experience timeless elegance and modern comfort in the heart of the
            city.
          </p>

          {/* Overlay Search */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-6 w-full max-w-4xl rounded-2xl bg-white/95 p-3 shadow-2xl backdrop-blur-md"
          >
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-5">
              <div className="col-span-2 sm:col-span-1">
                <label className="mb-1 block text-xs font-medium text-blue-900">
                  Check‑in
                </label>
                <input
                  type="date"
                  value={filters.checkIn}
                  onChange={(e) =>
                    setFilters({ ...filters, checkIn: e.target.value })
                  }
                  className="w-full rounded-xl border border-gray-200 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-yellow-500 text-black"
                />
              </div>
              <div className="col-span-2 sm:col-span-1">
                <label className="mb-1 block text-xs font-medium text-blue-900">
                  Check‑out
                </label>
                <input
                  type="date"
                  value={filters.checkOut}
                  onChange={(e) =>
                    setFilters({ ...filters, checkOut: e.target.value })
                  }
                  className="w-full rounded-xl border border-gray-200 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-yellow-500 text-black"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium text-blue-900">
                  Guests
                </label>
                <input
                  type="number"
                  min={1}
                  value={filters.guests}
                  onChange={(e) =>
                    setFilters({ ...filters, guests: +e.target.value })
                  }
                  className="w-full rounded-xl border border-gray-200 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-yellow-500 text-black"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="mb-1 block text-xs font-medium text-blue-900">
                  Room Type
                </label>
                <select
                  value={filters.type}
                  onChange={(e) =>
                    setFilters({ ...filters, type: e.target.value })
                  }
                  className="w-full rounded-xl border border-gray-200 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-yellow-500 text-black"
                >
                  <option>All</option>
                  <option>Deluxe</option>
                  <option>Suite</option>
                </select>
              </div>
              <button className="col-span-2 flex items-center justify-center gap-2 rounded-xl bg-yellow-600 px-4 py-2 text-sm font-semibold text-white shadow hover:bg-yellow-700 sm:col-span-1">
                <Search className="h-4 w-4" /> Search
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Rooms & Checkout */}
      <section className="mx-auto grid max-w-6xl grid-cols-1 gap-6 px-4 py-8 lg:grid-cols-3">
        {/* Cards */}
        <div className="lg:col-span-2">
          <div className="mb-3 flex items-center justify-between">
            <h2 className="text-xl font-semibold text-blue-900">
              Available Rooms
            </h2>
            <p className="text-sm text-gray-600">
              {visibleRooms.length} options
            </p>
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {visibleRooms.map((room) => (
              <motion.div
                layout
                key={room.id}
                className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm"
              >
                <div className="relative h-40 w-full">
                  <img
                    src={room.img}
                    alt={room.name}
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute right-3 top-3 rounded-full bg-white/90 px-2 py-1 text-xs text-gray-800 shadow">
                    {room.available ? "Available" : "Sold out"}
                  </div>
                </div>
                <div className="space-y-3 p-4">
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="text-base font-semibold text-blue-900">
                        {room.name}
                      </h3>
                      <div className="mt-1 flex items-center gap-1 text-sm text-yellow-600">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star
                            key={i}
                            className={
                              "h-4 w-4 " +
                              (i < Math.round(room.rating)
                                ? "fill-yellow-500"
                                : "fill-gray-200 text-gray-300")
                            }
                          />
                        ))}
                        <span className="ml-1 text-xs text-gray-600">
                          {room.rating}
                        </span>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-lg font-semibold text-blue-900">
                        ${room.price}
                        <span className="text-sm font-normal text-gray-500">
                          /night
                        </span>
                      </p>
                      <p className="text-xs text-gray-500">
                        Taxes & fees included
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {room.amenities.slice(0, 4).map((a) => (
                      <span
                        key={a}
                        className="rounded-full border border-gray-200 px-2 py-1 text-xs text-gray-600"
                      >
                        {a}
                      </span>
                    ))}
                  </div>
                  <div className="flex items-center justify-between">
                    <p className="text-xs text-gray-600">
                      Sleeps {room.guests} • {room.beds} bed(s)
                    </p>
                    <button
                      disabled={!room.available}
                      onClick={() => {
                        setSelectedRoom(room);
                        setStep(2);
                      }}
                      className={classNames(
                        "rounded-xl px-3 py-2 text-sm font-semibold shadow",
                        room.available
                          ? "bg-yellow-600 text-white hover:bg-yellow-700"
                          : "bg-gray-200 text-gray-500"
                      )}
                    >
                      {room.available ? "Book now" : "Unavailable"}
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Booking Sidebar */}
        <div className="lg:sticky lg:top-6">
          <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
            <h3 className="mb-3 text-lg font-semibold text-blue-900">
              Booking Summary
            </h3>
            {selectedRoom ? (
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <img
                    src={selectedRoom.img}
                    alt={selectedRoom.name}
                    className="h-16 w-20 rounded-lg object-cover"
                  />
                  <div>
                    <p className="text-sm font-semibold text-blue-900">
                      {selectedRoom.name}
                    </p>
                    <p className="text-xs text-gray-600">
                      {filters.checkIn || "—"} → {filters.checkOut || "—"}
                    </p>
                  </div>
                </div>
                <div className="rounded-xl bg-gray-50 p-3 text-sm text-gray-700">
                  <div className="flex items-center justify-between">
                    <span>Guests</span>
                    <span className="font-medium">{filters.guests}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Nightly Rate</span>
                    <span className="font-medium">${selectedRoom.price}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Taxes & Fees</span>
                    <span className="font-medium">Included</span>
                  </div>
                </div>
                <div className="flex items-center justify-between text-blue-900">
                  <span className="text-sm font-semibold">Total</span>
                  <span className="text-xl font-semibold">
                    ${selectedRoom.price}
                  </span>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => setStep(2)}
                    className={classNames(
                      "flex-1 rounded-xl px-4 py-2 text-sm font-semibold shadow",
                      step >= 2
                        ? "bg-blue-900 text-white"
                        : "bg-gray-100 text-blue-900 hover:bg-gray-200"
                    )}
                  >
                    Guest Info
                  </button>
                  <button
                    onClick={() => setStep(3)}
                    className={classNames(
                      "flex-1 rounded-xl px-4 py-2 text-sm font-semibold shadow",
                      step >= 3
                        ? "bg-yellow-600 text-white"
                        : "bg-gray-100 text-blue-900 hover:bg-gray-200"
                    )}
                  >
                    Payment
                  </button>
                </div>
                {step >= 2 && <GuestInfoForm onContinue={() => setStep(3)} />}
                {step >= 3 && <PaymentForm />}
              </div>
            ) : (
              <p className="text-sm text-gray-600">
                Select a room to see your booking summary and proceed to
                checkout.
              </p>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}

function GuestInfoForm({ onContinue }) {
  return (
    <form className="space-y-3">
      <div className="grid grid-cols-2 gap-2">
        <input
          className="rounded-xl border border-gray-200 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-yellow-500"
          placeholder="First name"
        />
        <input
          className="rounded-xl border border-gray-200 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-yellow-500"
          placeholder="Last name"
        />
      </div>
      <input
        className="w-full rounded-xl border border-gray-200 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-yellow-500"
        placeholder="Email address"
      />
      <input
        className="w-full rounded-xl border border-gray-200 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-yellow-500"
        placeholder="Phone number"
      />
      <button
        type="button"
        onClick={onContinue}
        className="w-full rounded-xl bg-blue-900 px-4 py-2 text-sm font-semibold text-white shadow hover:bg-blue-950"
      >
        Continue to Payment
      </button>
    </form>
  );
}

function PaymentForm() {
  return (
    <form className="mt-3 space-y-3">
      <div className="grid grid-cols-1 gap-2">
        <input
          className="w-full rounded-xl border border-gray-200 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-yellow-500"
          placeholder="Cardholder name"
        />
        <input
          className="w-full rounded-xl border border-gray-200 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-yellow-500"
          placeholder="Card number"
        />
      </div>
      <div className="grid grid-cols-2 gap-2">
        <input
          className="rounded-xl border border-gray-200 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-yellow-500"
          placeholder="MM/YY"
        />
        <input
          className="rounded-xl border border-gray-200 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-yellow-500"
          placeholder="CVC"
        />
      </div>
      <button className="w-full rounded-xl bg-yellow-600 px-4 py-2 text-sm font-semibold text-white shadow hover:bg-yellow-700">
        Pay Securely
      </button>
      <p className="text-center text-xs text-gray-500">
        Payments are encrypted and secured.
      </p>
    </form>
  );
}

// ---- Shell to switch between Admin & Customer ----
export default function HotelApp() {
  const [mode, setMode] = useState("customer"); // 'admin' | 'customer'
  return (
    <div className="min-h-screen w-full bg-gradient-to-b from-gray-50 to-white p-4 sm:p-8">
      {/* Brand + Switch */}
      <div className="mx-auto mb-6 flex max-w-6xl flex-col items-center justify-between gap-4 sm:flex-row">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-900 text-white shadow">
            <Home className="h-6 w-6" />
          </div>
          <div>
            <h1 className="text-xl font-semibold text-blue-900">
            Kachi hotel
            </h1>
            <p className="text-xs text-gray-600">
              Modern hospitality, elegant design
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2 rounded-2xl bg-white p-1 shadow ring-1 ring-gray-200">
          <button
            onClick={() => setMode("customer")}
            className={classNames(
              "rounded-2xl px-4 py-2 text-sm font-semibold",
              mode === "customer"
                ? "bg-yellow-600 text-white"
                : "text-blue-900 hover:bg-gray-100"
            )}
          >
            Customer Portal
          </button>
          <button
            onClick={() => setMode("admin")}
            className={classNames(
              "rounded-2xl px-4 py-2 text-sm font-semibold",
              mode === "admin"
                ? "bg-blue-900 text-white"
                : "text-blue-900 hover:bg-gray-100"
            )}
          >
            Admin Dashboard
          </button>
        </div>
      </div>

      <AnimatePresence mode="wait">
        {mode === "admin" ? (
          <motion.div
            key="admin"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
          >
            <AdminDashboard />
          </motion.div>
        ) : (
          <motion.div
            key="customer"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
          >
            <BookingPortal />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Footer */}
      <footer className="mx-auto mt-8 max-w-6xl text-center text-xs text-gray-500">
        © {new Date().getFullYear()} kachi Hotel • Crafted with{" "}
        <span className="text-yellow-600">♥</span>
      </footer>
    </div>
  );
}
