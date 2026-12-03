"use client";

import { useEffect, useState, type FormEvent } from "react";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  CreditCard,
  X,
} from "lucide-react";

import {
  createBooking,
  getServiceBookingFields,
  type Booking,
  type PaymentMethod,
} from "@/data/bookings";
import { formatServicePrice, type Service } from "@/data/services";

interface BookingDialogProps {
  service: Service;
  onClose: () => void;
}

type BookingStep = "details" | "payment" | "success";

const paymentMethods: { value: PaymentMethod; label: string }[] = [
  { value: "bank-transfer", label: "Bank transfer" },
  { value: "e-wallet", label: "E-wallet" },
  { value: "qris", label: "QRIS" },
];

const fieldClassName =
  "mt-2 w-full rounded-xl border border-slate-200 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-[#2563EB] focus:ring-2 focus:ring-blue-100";

function getErrorMessage(error: unknown): string {
  return error instanceof Error
    ? error.message
    : "Something went wrong while saving this booking.";
}

export default function BookingDialog({
  service,
  onClose,
}: BookingDialogProps) {
  const [step, setStep] = useState<BookingStep>("details");
  const [customerName, setCustomerName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [preferredDate, setPreferredDate] = useState("");
  const [note, setNote] = useState("");
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod | "">("");
  const [savedBooking, setSavedBooking] = useState<Booking | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        onClose();
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [onClose]);

  function handleDetailsSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");

    const selectedDate = new Date(`${preferredDate}T00:00:00`);
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    if (!Number.isFinite(selectedDate.getTime()) || selectedDate < today) {
      setError("Choose today or a future date for your preferred session.");
      return;
    }

    setStep("payment");
  }

  function handlePaymentSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");

    if (!paymentMethod) {
      setError("Choose a payment method to continue.");
      return;
    }

    try {
      const booking = createBooking({
        ...getServiceBookingFields(service),
        customerName: customerName.trim(),
        email: email.trim().toLowerCase(),
        phone: phone.trim(),
        preferredDate,
        note: note.trim(),
        paymentMethod,
        paymentStatus: "simulated-paid",
        status: "confirmed",
      });
      setSavedBooking(booking);
      setStep("success");
    } catch (caughtError) {
      setError(getErrorMessage(caughtError));
    }
  }

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center overflow-y-auto bg-slate-950/60 p-4 backdrop-blur-sm"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}>
      <section
        aria-labelledby="booking-dialog-title"
        aria-modal="true"
        className="my-auto w-full max-w-xl rounded-3xl bg-white p-6 shadow-2xl sm:p-8"
        role="dialog">
        <div className="mb-6 flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#2563EB]">
              {step === "details"
                ? "Step 1 of 2 · Your details"
                : step === "payment"
                  ? "Step 2 of 2 · Payment"
                  : "Booking complete"}
            </p>
            <h2
              className="mt-2 text-2xl font-extrabold text-[#102B69]"
              id="booking-dialog-title">
              {step === "success" ? "Booking confirmed!" : service.title}
            </h2>
          </div>
          <button
            aria-label="Close booking dialog"
            className="rounded-full p-2 text-slate-500 transition hover:bg-slate-100 hover:text-slate-900"
            onClick={onClose}
            type="button">
            <X size={20} />
          </button>
        </div>

        {step === "details" && (
          <form className="space-y-4" onSubmit={handleDetailsSubmit}>
            <p className="text-sm leading-6 text-slate-600">
              Fill in your contact details and preferred session date.
            </p>
            <div className="rounded-2xl bg-[#EAF1FF] p-4">
              <p className="text-xs font-bold uppercase tracking-wider text-[#2563EB]">
                Service price
              </p>
              <p className="mt-1 text-lg font-extrabold text-[#102B69]">
                {formatServicePrice(service.price)}
              </p>
            </div>

            <label className="block text-sm font-semibold text-slate-700">
              Full name
              <input
                autoComplete="name"
                className={fieldClassName}
                minLength={2}
                onChange={(event) => setCustomerName(event.target.value)}
                required
                value={customerName}
              />
            </label>

            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block text-sm font-semibold text-slate-700">
                Email
                <input
                  autoComplete="email"
                  className={fieldClassName}
                  onChange={(event) => setEmail(event.target.value)}
                  required
                  type="email"
                  value={email}
                />
              </label>

              <label className="block text-sm font-semibold text-slate-700">
                Phone number
                <input
                  autoComplete="tel"
                  className={fieldClassName}
                  minLength={8}
                  onChange={(event) => setPhone(event.target.value)}
                  required
                  type="tel"
                  value={phone}
                />
              </label>
            </div>

            <label className="block text-sm font-semibold text-slate-700">
              Preferred date
              <input
                className={fieldClassName}
                onChange={(event) => setPreferredDate(event.target.value)}
                required
                type="date"
                value={preferredDate}
              />
            </label>

            <label className="block text-sm font-semibold text-slate-700">
              Note <span className="font-normal text-slate-400">(optional)</span>
              <textarea
                className={fieldClassName}
                onChange={(event) => setNote(event.target.value)}
                rows={3}
                value={note}
              />
            </label>

            {error && (
              <p className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">
                {error}
              </p>
            )}

            <button
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#2563EB] px-5 py-3.5 text-sm font-bold text-white transition hover:bg-[#102B69]"
              type="submit">
              Continue to payment <ArrowRight size={17} />
            </button>
          </form>
        )}

        {step === "payment" && (
          <form className="space-y-5" onSubmit={handlePaymentSubmit}>
            <div className="rounded-2xl bg-[#EAF1FF] p-4">
              <p className="text-xs font-bold uppercase tracking-wider text-[#2563EB]">
                Booking for
              </p>
              <p className="mt-1 font-bold text-[#102B69]">{customerName}</p>
              <p className="mt-1 text-sm text-slate-600">
                {service.title} · {preferredDate}
              </p>
              <p className="mt-3 border-t border-blue-200 pt-3 text-sm font-bold text-[#102B69]">
                Total: {formatServicePrice(service.price)}
              </p>
            </div>

            <fieldset className="space-y-3">
              <legend className="text-sm font-bold text-slate-800">
                Choose a payment method
              </legend>
              {paymentMethods.map((method) => (
                <label
                  className={`flex cursor-pointer items-center gap-3 rounded-xl border p-4 transition ${
                    paymentMethod === method.value
                      ? "border-[#2563EB] bg-blue-50"
                      : "border-slate-200 hover:border-blue-300"
                  }`}
                  key={method.value}>
                  <input
                    checked={paymentMethod === method.value}
                    className="accent-[#2563EB]"
                    name="payment-method"
                    onChange={() => setPaymentMethod(method.value)}
                    required
                    type="radio"
                    value={method.value}
                  />
                  <CreditCard className="text-[#2563EB]" size={18} />
                  <span className="text-sm font-semibold text-slate-700">
                    {method.label}
                  </span>
                </label>
              ))}
            </fieldset>

            <p className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm leading-6 text-amber-900">
              Demo only: this simulates a successful payment. No money will be
              charged.
            </p>

            {error && (
              <p className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">
                {error}
              </p>
            )}

            <div className="flex flex-col-reverse gap-3 sm:flex-row">
              <button
                className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-slate-200 px-5 py-3.5 text-sm font-bold text-slate-700 transition hover:bg-slate-50"
                onClick={() => {
                  setError("");
                  setStep("details");
                }}
                type="button">
                <ArrowLeft size={17} /> Back
              </button>
              <button
                className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#2563EB] px-5 py-3.5 text-sm font-bold text-white transition hover:bg-[#102B69]"
                type="submit">
                Simulate successful payment
              </button>
            </div>
          </form>
        )}

        {step === "success" && savedBooking && (
          <div className="text-center">
            <CheckCircle2
              className="mx-auto text-emerald-500"
              size={56}
              strokeWidth={1.8}
            />
            <p className="mt-4 text-slate-600">
              Your booking and demo payment were recorded successfully.
            </p>
            <div className="my-6 rounded-2xl bg-slate-50 p-4 text-left">
              <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                Booking reference
              </p>
              <p className="mt-1 break-all font-mono font-bold text-[#102B69]">
                {savedBooking.id}
              </p>
              <p className="mt-3 text-sm text-slate-600">
                {service.title} · {paymentMethods.find(
                  (method) => method.value === savedBooking.paymentMethod,
                )?.label}
              </p>
              <p className="mt-2 text-sm font-bold text-[#102B69]">
                {formatServicePrice(service.price)}
              </p>
            </div>
            <p className="mb-5 text-xs leading-5 text-slate-500">
              Demo data is stored in this browser only. It is not a real payment
              or an online booking.
            </p>
            <button
              className="w-full rounded-xl bg-[#102B69] px-5 py-3.5 text-sm font-bold text-white transition hover:bg-[#2563EB]"
              onClick={onClose}
              type="button">
              Done
            </button>
          </div>
        )}
      </section>
    </div>
  );
}
