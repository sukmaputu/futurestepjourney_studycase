import type { Service } from "@/data/services";

export type PaymentMethod = "bank-transfer" | "e-wallet" | "qris";
export type BookingStatus = "confirmed" | "completed" | "cancelled";

export interface Booking {
  id: string;
  serviceId: string;
  serviceSlug: string;
  serviceTitle: string;
  servicePrice?: number;
  customerName: string;
  email: string;
  phone: string;
  preferredDate: string;
  note: string;
  paymentMethod: PaymentMethod;
  paymentStatus: "simulated-paid";
  status: BookingStatus;
  createdAt: string;
}

export type NewBooking = Omit<Booking, "id" | "createdAt">;

const STORAGE_KEY = "fsj-bookings-v1";
export const BOOKINGS_UPDATED_EVENT = "fsj-bookings-updated";

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" && value !== null;

export function isBookingStatus(value: string): value is BookingStatus {
  return (
    value === "confirmed" || value === "completed" || value === "cancelled"
  );
}

function isPaymentMethod(value: unknown): value is PaymentMethod {
  return (
    value === "bank-transfer" || value === "e-wallet" || value === "qris"
  );
}

function isBooking(value: unknown): value is Booking {
  return (
    isRecord(value) &&
    typeof value.id === "string" &&
    typeof value.serviceId === "string" &&
    typeof value.serviceSlug === "string" &&
    typeof value.serviceTitle === "string" &&
    (value.servicePrice === undefined ||
      (typeof value.servicePrice === "number" &&
        Number.isSafeInteger(value.servicePrice) &&
        value.servicePrice >= 0)) &&
    typeof value.customerName === "string" &&
    typeof value.email === "string" &&
    typeof value.phone === "string" &&
    typeof value.preferredDate === "string" &&
    typeof value.note === "string" &&
    isPaymentMethod(value.paymentMethod) &&
    value.paymentStatus === "simulated-paid" &&
    typeof value.status === "string" &&
    isBookingStatus(value.status) &&
    typeof value.createdAt === "string" &&
    Number.isFinite(Date.parse(value.createdAt))
  );
}

function readStoredBookings(): Booking[] {
  if (typeof window === "undefined") {
    throw new Error("Booking data is only available in the browser.");
  }

  const storedValue = window.localStorage.getItem(STORAGE_KEY);
  if (storedValue === null) {
    return [];
  }

  let parsedValue: unknown;
  try {
    parsedValue = JSON.parse(storedValue);
  } catch {
    throw new Error("Saved booking data is corrupted. Clear browser storage to continue.");
  }

  if (!Array.isArray(parsedValue) || !parsedValue.every(isBooking)) {
    throw new Error("Saved booking data has an invalid format.");
  }

  return parsedValue;
}

function writeBookings(bookings: Booking[]): void {
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(bookings));
  window.dispatchEvent(new Event(BOOKINGS_UPDATED_EVENT));
}

export function getBookings(): Booking[] {
  return readStoredBookings();
}

export function createBooking(input: NewBooking): Booking {
  const booking: Booking = {
    ...input,
    id: `FSJ-${Date.now().toString(36).toUpperCase()}-${Math.random()
      .toString(36)
      .slice(2, 8)
      .toUpperCase()}`,
    createdAt: new Date().toISOString(),
  };

  writeBookings([booking, ...readStoredBookings()]);
  return booking;
}

export function updateBookingStatus(
  bookingId: string,
  status: BookingStatus,
): Booking[] {
  const bookings = readStoredBookings();
  let bookingFound = false;
  const updatedBookings = bookings.map((booking) => {
    if (booking.id !== bookingId) {
      return booking;
    }

    bookingFound = true;
    return { ...booking, status };
  });

  if (!bookingFound) {
    throw new Error("Booking not found. Refresh the dashboard and try again.");
  }

  writeBookings(updatedBookings);
  return updatedBookings;
}

export function getPaymentMethodLabel(method: PaymentMethod): string {
  switch (method) {
    case "bank-transfer":
      return "Bank transfer";
    case "e-wallet":
      return "E-wallet";
    case "qris":
      return "QRIS";
  }
}

export function getBookingStatusLabel(status: BookingStatus): string {
  switch (status) {
    case "confirmed":
      return "Confirmed";
    case "completed":
      return "Completed";
    case "cancelled":
      return "Cancelled";
  }
}

export function getServiceBookingFields(service: Service) {
  return {
    serviceId: service.id,
    serviceSlug: service.slug,
    serviceTitle: service.title,
    servicePrice: service.price,
  };
}
