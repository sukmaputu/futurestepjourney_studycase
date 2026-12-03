"use client";

import { useCallback, useEffect, useMemo, useState, type FormEvent } from "react";
import Link from "next/link";
import { Eye, EyeOff, LogOut, ShieldCheck } from "lucide-react";

import {
  getBookingStatusLabel,
  getBookings,
  getPaymentMethodLabel,
  isBookingStatus,
  updateBookingStatus,
  type Booking,
  type BookingStatus,
} from "@/data/bookings";
import {
  getContactMessages,
  updateContactMessageStatus,
  type ContactMessage,
  type ContactMessageStatus,
} from "@/data/contact-messages";
import { formatServicePrice } from "@/data/services";

const SESSION_KEY = "fsj-admin-demo-session";

type StatusFilter = "all" | BookingStatus;

function getErrorMessage(error: unknown): string {
  return error instanceof Error
    ? error.message
    : "Something went wrong while loading booking data.";
}

function formatDate(value: string): string {
  const date = new Date(value);
  if (!Number.isFinite(date.getTime())) {
    return value;
  }

  return new Intl.DateTimeFormat("id-ID", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(date);
}

const statusClassNames: Record<BookingStatus, string> = {
  confirmed: "bg-blue-100 text-blue-800",
  completed: "bg-emerald-100 text-emerald-800",
  cancelled: "bg-rose-100 text-rose-800",
};

export default function AdminDashboard() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [pin, setPin] = useState("");
  const [isPinVisible, setIsPinVisible] = useState(false);
  const [loginError, setLoginError] = useState("");
  const [dashboardError, setDashboardError] = useState("");
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [contactMessages, setContactMessages] = useState<ContactMessage[]>([]);
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("all");
  const configuredPin = process.env.NEXT_PUBLIC_ADMIN_PIN;

  const refreshDashboardData = useCallback(() => {
    try {
      setBookings(getBookings());
      setContactMessages(getContactMessages());
      setDashboardError("");
    } catch (error) {
      setDashboardError(getErrorMessage(error));
    }
  }, []);

  useEffect(() => {
    function syncSession() {
      try {
        const isSessionActive =
          window.sessionStorage.getItem(SESSION_KEY) === "active";
        setIsAuthenticated(isSessionActive);
        if (isSessionActive) {
          refreshDashboardData();
        }
      } catch (error) {
        setLoginError(getErrorMessage(error));
      }
    }

    function syncDashboardData() {
      try {
        if (window.sessionStorage.getItem(SESSION_KEY) === "active") {
          refreshDashboardData();
        }
      } catch (error) {
        setDashboardError(getErrorMessage(error));
      }
    }

    syncSession();
    window.addEventListener("fsj-bookings-updated", syncDashboardData);
    window.addEventListener(
      "fsj-contact-messages-updated",
      syncDashboardData,
    );
    window.addEventListener("storage", syncDashboardData);

    return () => {
      window.removeEventListener("fsj-bookings-updated", syncDashboardData);
      window.removeEventListener(
        "fsj-contact-messages-updated",
        syncDashboardData,
      );
      window.removeEventListener("storage", syncDashboardData);
    };
  }, [refreshDashboardData]);

  const filteredBookings = useMemo(
    () =>
      statusFilter === "all"
        ? bookings
        : bookings.filter((booking) => booking.status === statusFilter),
    [bookings, statusFilter],
  );

  function handleLogin(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoginError("");

    if (!configuredPin) {
      setLoginError(
        "Set NEXT_PUBLIC_ADMIN_PIN in .env.local and restart the development server.",
      );
      return;
    }

    if (pin !== configuredPin) {
      setLoginError("Incorrect demo PIN.");
      return;
    }

    try {
      window.sessionStorage.setItem(SESSION_KEY, "active");
      setIsAuthenticated(true);
      setPin("");
      refreshDashboardData();
    } catch (error) {
      setLoginError(getErrorMessage(error));
    }
  }

  function handleLogout() {
    try {
      window.sessionStorage.removeItem(SESSION_KEY);
      setIsAuthenticated(false);
      setBookings([]);
      setLoginError("");
    } catch (error) {
      setDashboardError(getErrorMessage(error));
    }
  }

  function handleStatusChange(bookingId: string, value: string) {
    if (!isBookingStatus(value)) {
      setDashboardError("Choose a valid booking status.");
      return;
    }

    try {
      setBookings(updateBookingStatus(bookingId, value));
      setDashboardError("");
    } catch (error) {
      setDashboardError(getErrorMessage(error));
    }
  }

  function handleContactMessageStatusChange(
    messageId: string,
    status: ContactMessageStatus,
  ) {
    try {
      setContactMessages(updateContactMessageStatus(messageId, status));
      setDashboardError("");
    } catch (error) {
      setDashboardError(getErrorMessage(error));
    }
  }

  if (!isAuthenticated) {
    return (
      <main className="flex min-h-[calc(100svh-5rem)] items-center justify-center bg-[#F8FAFC] px-6 py-16">
        <form
          className="w-full max-w-md rounded-3xl border border-slate-200 bg-white p-8 shadow-xl"
          onSubmit={handleLogin}>
          <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#EAF1FF] text-[#2563EB]">
            <ShieldCheck size={28} />
          </div>
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#2563EB]">
            First Step Journey
          </p>
          <h1 className="mt-2 text-3xl font-extrabold text-[#102B69]">
            Admin dashboard
          </h1>
          <p className="mt-3 text-sm leading-6 text-slate-600">
            Enter the demo PIN to view and manage bookings saved in this
            browser.
          </p>

          <label
            className="mt-6 block text-sm font-semibold text-slate-700"
            htmlFor="admin-pin">
            Demo PIN
          </label>
          <div className="relative mt-2">
            <input
              id="admin-pin"
              autoComplete="current-password"
              className="w-full rounded-xl border border-slate-200 px-4 py-3 pr-12 text-sm outline-none transition focus:border-[#2563EB] focus:ring-2 focus:ring-blue-100"
              onChange={(event) => setPin(event.target.value)}
              required
              type={isPinVisible ? "text" : "password"}
              value={pin}
            />
            <button
              aria-label={isPinVisible ? "Hide PIN" : "Show PIN"}
              aria-pressed={isPinVisible}
              className="absolute inset-y-0 right-0 flex items-center px-4 text-slate-500 transition hover:text-[#2563EB]"
              onClick={() => setIsPinVisible((visible) => !visible)}
              type="button">
              {isPinVisible ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>

          {loginError && (
            <p className="mt-4 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">
              {loginError}
            </p>
          )}

          <button
            className="mt-5 w-full rounded-xl bg-[#2563EB] px-5 py-3.5 text-sm font-bold text-white transition hover:bg-[#102B69]"
            type="submit">
            Open dashboard
          </button>

          <p className="mt-5 text-xs leading-5 text-slate-500">
            Demo only: this frontend PIN is visible in the browser bundle and
            does not provide real access security. Booking data stays in this
            browser.
          </p>
        </form>
      </main>
    );
  }

  const confirmedCount = bookings.filter(
    (booking) => booking.status === "confirmed",
  ).length;
  const completedCount = bookings.filter(
    (booking) => booking.status === "completed",
  ).length;
  const cancelledCount = bookings.filter(
    (booking) => booking.status === "cancelled",
  ).length;

  return (
    <main className="min-h-[calc(100svh-5rem)] bg-[#F8FAFC] px-6 py-12 sm:py-16">
      <div className="mx-auto max-w-7xl">
        <header className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#2563EB]">
              First Step Journey
            </p>
            <h1 className="mt-2 text-3xl font-extrabold text-[#102B69] sm:text-4xl">
              Booking dashboard
            </h1>
            <p className="mt-2 text-sm text-slate-600">
              Review demo bookings and update their status.
            </p>
          </div>
          <button
            className="inline-flex items-center justify-center gap-2 self-start rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-bold text-slate-700 transition hover:bg-slate-50 sm:self-auto"
            onClick={handleLogout}
            type="button">
            <LogOut size={17} /> Log out
          </button>
        </header>

        <div className="mt-8 rounded-2xl border border-amber-200 bg-amber-50 px-5 py-4 text-sm leading-6 text-amber-900">
          Demo mode: bookings and simulated payments are stored only in this
          browser. They are not shared across devices and no real payment is
          processed.
        </div>

        {dashboardError && (
          <p className="mt-5 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">
            {dashboardError}
          </p>
        )}

        <section
          aria-label="Booking totals"
          className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { label: "Total bookings", value: bookings.length },
            { label: "Confirmed", value: confirmedCount },
            { label: "Completed", value: completedCount },
            { label: "Cancelled", value: cancelledCount },
          ].map((stat) => (
            <div
              className="rounded-2xl border border-slate-200 bg-white p-5"
              key={stat.label}>
              <p className="text-sm font-medium text-slate-500">{stat.label}</p>
              <p className="mt-2 text-3xl font-extrabold text-[#102B69]">
                {stat.value}
              </p>
            </div>
          ))}
        </section>

        <section className="mt-10">
          <div className="mb-5 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <h2 className="text-xl font-bold text-[#102B69]">
              Customer bookings
            </h2>
            <label className="flex items-center gap-3 text-sm font-semibold text-slate-600">
              Filter
              <select
                className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm text-slate-700 outline-none focus:border-[#2563EB]"
                onChange={(event) => {
                  const value = event.target.value;
                  if (value === "all" || isBookingStatus(value)) {
                    setStatusFilter(value);
                    setDashboardError("");
                  } else {
                    setDashboardError("Choose a valid booking filter.");
                  }
                }}
                value={statusFilter}>
                <option value="all">All statuses</option>
                <option value="confirmed">Confirmed</option>
                <option value="completed">Completed</option>
                <option value="cancelled">Cancelled</option>
              </select>
            </label>
          </div>

          {filteredBookings.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-14 text-center">
              <h3 className="font-bold text-[#102B69]">
                {bookings.length === 0
                  ? "No bookings yet"
                  : "No bookings match this filter"}
              </h3>
              <p className="mt-2 text-sm text-slate-500">
                {bookings.length === 0
                  ? "Bookings completed from the Services page will appear here."
                  : "Choose another status to see more bookings."}
              </p>
              {bookings.length === 0 && (
                <Link
                  className="mt-5 inline-flex rounded-xl bg-[#2563EB] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#102B69]"
                  href="/service">
                  Browse services
                </Link>
              )}
            </div>
          ) : (
            <div className="grid gap-5">
              {filteredBookings.map((booking) => (
                <BookingCard
                  booking={booking}
                  key={booking.id}
                  onStatusChange={handleStatusChange}
                />
              ))}
            </div>
          )}
        </section>

        <section aria-label="Contact messages" className="mt-12">
          <div className="mb-5 flex flex-wrap items-center gap-3">
            <h2 className="text-xl font-bold text-[#102B69]">
              Contact messages
            </h2>
            <span className="rounded-full bg-blue-100 px-3 py-1 text-xs font-bold text-blue-800">
              {contactMessages.filter((message) => message.status === "unread").length}{" "}
              new
            </span>
          </div>

          {contactMessages.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-12 text-center">
              <h3 className="font-bold text-[#102B69]">No contact messages yet</h3>
              <p className="mt-2 text-sm text-slate-500">
                Messages submitted through the Contact page will appear here.
              </p>
            </div>
          ) : (
            <div className="grid gap-5">
              {contactMessages.map((message) => (
                <ContactMessageCard
                  key={message.id}
                  message={message}
                  onStatusChange={handleContactMessageStatusChange}
                />
              ))}
            </div>
          )}
        </section>
      </div>
    </main>
  );
}

function ContactMessageCard({
  message,
  onStatusChange,
}: {
  message: ContactMessage;
  onStatusChange: (
    messageId: string,
    status: ContactMessageStatus,
  ) => void;
}) {
  const isUnread = message.status === "unread";

  return (
    <article
      className={`rounded-2xl border bg-white p-5 shadow-sm sm:p-6 ${
        isUnread ? "border-blue-200" : "border-slate-200"
      }`}>
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
        <div>
          <div className="flex flex-wrap items-center gap-3">
            <h3 className="text-lg font-bold text-[#102B69]">
              {message.subject}
            </h3>
            <span
              className={`rounded-full px-3 py-1 text-xs font-bold ${
                isUnread
                  ? "bg-blue-100 text-blue-800"
                  : "bg-slate-100 text-slate-600"
              }`}>
              {isUnread ? "New" : "Read"}
            </span>
          </div>
          <p className="mt-1 text-xs text-slate-500">
            {message.id} · Received {formatDate(message.createdAt)}
          </p>
        </div>
        <button
          className="self-start rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-bold text-slate-700 transition hover:border-[#2563EB] hover:text-[#2563EB]"
          onClick={() =>
            onStatusChange(message.id, isUnread ? "read" : "unread")
          }
          type="button">
          Mark as {isUnread ? "read" : "unread"}
        </button>
      </div>

      <div className="mt-5 border-t border-slate-100 pt-4">
        <p className="font-semibold text-slate-800">{message.name}</p>
        <a
          className="mt-1 inline-block break-all text-sm text-[#2563EB] hover:underline"
          href={`mailto:${message.email}`}>
          {message.email}
        </a>
        <p className="mt-4 whitespace-pre-wrap break-words text-sm leading-7 text-slate-700">
          {message.message}
        </p>
      </div>
    </article>
  );
}

function BookingCard({
  booking,
  onStatusChange,
}: {
  booking: Booking;
  onStatusChange: (bookingId: string, status: string) => void;
}) {
  return (
    <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-start">
        <div>
          <div className="flex flex-wrap items-center gap-3">
            <h3 className="text-lg font-bold text-[#102B69]">
              {booking.serviceTitle}
            </h3>
            <span
              className={`rounded-full px-3 py-1 text-xs font-bold ${statusClassNames[booking.status]}`}>
              {getBookingStatusLabel(booking.status)}
            </span>
          </div>
          <p className="mt-1 text-xs text-slate-500">
            {booking.id} · Created {formatDate(booking.createdAt)}
          </p>
        </div>

        <label className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-500">
          Update status
          <select
            className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-semibold normal-case tracking-normal text-slate-700 outline-none focus:border-[#2563EB]"
            onChange={(event) =>
              onStatusChange(booking.id, event.target.value)
            }
            value={booking.status}>
            <option value="confirmed">Confirmed</option>
            <option value="completed">Completed</option>
            <option value="cancelled">Cancelled</option>
          </select>
        </label>
      </div>

      <div className="mt-5 grid gap-4 border-t border-slate-100 pt-5 text-sm sm:grid-cols-2 lg:grid-cols-5">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
            Customer
          </p>
          <p className="mt-1 font-semibold text-slate-800">
            {booking.customerName}
          </p>
          <a
            className="mt-1 block break-all text-[#2563EB] hover:underline"
            href={`mailto:${booking.email}`}>
            {booking.email}
          </a>
          <a
            className="mt-1 block text-slate-600 hover:text-[#2563EB]"
            href={`tel:${booking.phone}`}>
            {booking.phone}
          </a>
        </div>
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
            Service price
          </p>
          <p className="mt-1 font-semibold text-slate-800">
            {booking.servicePrice === undefined
              ? "Price not recorded"
              : formatServicePrice(booking.servicePrice)}
          </p>
        </div>
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
            Preferred date
          </p>
          <p className="mt-1 font-semibold text-slate-800">
            {booking.preferredDate}
          </p>
        </div>
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
            Demo payment
          </p>
          <p className="mt-1 font-semibold text-emerald-700">
            Simulated successful
          </p>
          <p className="mt-1 text-slate-600">
            {getPaymentMethodLabel(booking.paymentMethod)}
          </p>
        </div>
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
            Customer note
          </p>
          <p className="mt-1 whitespace-pre-wrap text-slate-700">
            {booking.note || "No note"}
          </p>
        </div>
      </div>
    </article>
  );
}
