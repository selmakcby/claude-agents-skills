"use client";

import { useState } from "react";
import { MapPin, CalendarDays, Search, Loader2 } from "lucide-react";
import { bookingSchema, type BookingFieldErrors } from "@/lib/schemas/booking";

const inputBaseClass =
  "w-full rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-slate-900 placeholder-slate-400 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:ring-offset-2";

const iconWrapClass =
  "pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400";

interface FieldProps {
  id: string;
  label: string;
  error?: string;
  children: React.ReactNode;
}

function Field({ id, label, error, children }: FieldProps) {
  return (
    <div className="flex flex-col gap-1">
      <label htmlFor={id} className="text-sm font-medium text-slate-700">
        {label}
      </label>
      {children}
      {error && (
        <p aria-live="polite" className="text-red-600 text-sm">
          {error}
        </p>
      )}
    </div>
  );
}

const FIELD_KEYS: readonly (keyof BookingFieldErrors)[] = [
  "pickupLocation",
  "dropoffLocation",
  "pickupDate",
  "dropoffDate",
];

const isFieldKey = (value: unknown): value is keyof BookingFieldErrors =>
  typeof value === "string" && (FIELD_KEYS as readonly string[]).includes(value);

export default function BookingForm() {
  const [pickupLocation, setPickupLocation] = useState("");
  const [dropoffLocation, setDropoffLocation] = useState("");
  const [pickupDate, setPickupDate] = useState("");
  const [dropoffDate, setDropoffDate] = useState("");
  const [errors, setErrors] = useState<BookingFieldErrors>({});
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrors({});
    setSubmitted(false);

    const result = bookingSchema.safeParse({
      pickupLocation,
      dropoffLocation,
      pickupDate,
      dropoffDate,
    });

    if (!result.success) {
      const fieldErrors: BookingFieldErrors = {};
      for (const issue of result.error.issues) {
        const field = issue.path[0];
        if (isFieldKey(field) && !fieldErrors[field]) {
          fieldErrors[field] = issue.message;
        }
      }
      setErrors(fieldErrors);
      return;
    }

    // NOTE: This client-side validation is for UX only.
    // The future /api/search Route Handler MUST re-run bookingSchema.safeParse
    // on the server before any business logic — never trust client-side Zod alone.
    setLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 600));
    setLoading(false);
    setSubmitted(true);
  };

  return (
    <div className="bg-white rounded-xl shadow-2xl p-6 md:p-8">
      {submitted && (
        <p
          role="status"
          className="mb-4 rounded-lg bg-emerald-50 border border-emerald-200 px-4 py-3 text-sm text-emerald-800"
        >
          Aramanız alındı. Uygun araçlar listeleniyor...
        </p>
      )}
      <form onSubmit={handleSubmit} noValidate>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 items-end">
          <Field id="pickupLocation" label="Alış Yeri" error={errors.pickupLocation}>
            <div className="relative">
              <span className={iconWrapClass}>
                <MapPin className="w-4 h-4" />
              </span>
              <input
                id="pickupLocation"
                type="text"
                placeholder="Nereden?"
                value={pickupLocation}
                onChange={(e) => setPickupLocation(e.target.value)}
                className={`${inputBaseClass} pl-9`}
              />
            </div>
          </Field>

          <Field id="dropoffLocation" label="İade Yeri" error={errors.dropoffLocation}>
            <div className="relative">
              <span className={iconWrapClass}>
                <MapPin className="w-4 h-4" />
              </span>
              <input
                id="dropoffLocation"
                type="text"
                placeholder="Nereye?"
                value={dropoffLocation}
                onChange={(e) => setDropoffLocation(e.target.value)}
                className={`${inputBaseClass} pl-9`}
              />
            </div>
          </Field>

          <Field id="pickupDate" label="Alış Tarihi" error={errors.pickupDate}>
            <div className="relative">
              <span className={iconWrapClass}>
                <CalendarDays className="w-4 h-4" />
              </span>
              <input
                id="pickupDate"
                type="date"
                value={pickupDate}
                onChange={(e) => setPickupDate(e.target.value)}
                className={`${inputBaseClass} pl-9`}
              />
            </div>
          </Field>

          <Field id="dropoffDate" label="İade Tarihi" error={errors.dropoffDate}>
            <div className="relative">
              <span className={iconWrapClass}>
                <CalendarDays className="w-4 h-4" />
              </span>
              <input
                id="dropoffDate"
                type="date"
                value={dropoffDate}
                onChange={(e) => setDropoffDate(e.target.value)}
                className={`${inputBaseClass} pl-9`}
              />
            </div>
          </Field>

          <div className="flex flex-col gap-1">
            <span className="text-sm font-medium text-transparent select-none" aria-hidden>
              &nbsp;
            </span>
            <button
              type="submit"
              disabled={loading}
              className="flex items-center justify-center gap-2 h-11 w-full rounded-lg bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:ring-offset-2 disabled:opacity-70 disabled:cursor-not-allowed"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Aranıyor...
                </>
              ) : (
                <>
                  <Search className="w-4 h-4" />
                  Araç Ara
                </>
              )}
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
