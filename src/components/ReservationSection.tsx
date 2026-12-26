"use client";

import React, { useMemo, useState } from "react";
import {
  CHAIR_IMAGES,
  generateReservationDays,
  RESERVATION_TIMES,
} from "@/data/cafeData";
import { RollButton } from "./RollButton";
import { MinusIcon, PlusIcon, RIBBON_PATHS } from "./SvgArtwork";

interface ReservationConfirmation {
  reference: string;
  guests: number;
  day: string;
  time: string;
  name: string;
  phone: string;
}

export function ReservationSection() {
  const days = useMemo(() => generateReservationDays(42), []);

  const [guests, setGuests] = useState(3);
  const [day, setDay] = useState(days[0] ?? "Today");
  const [time, setTime] = useState("10 am");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [confirmation, setConfirmation] = useState<ReservationConfirmation | null>(null);

  const handleDecrement = () => setGuests((g) => Math.max(1, g - 1));
  const handleIncrement = () => setGuests((g) => Math.min(8, g + 1));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    const trimmedName = name.trim();
    const trimmedPhone = phone.trim();

    if (trimmedName.length < 2) {
      setError("Please enter your first and last name.");
      return;
    }

    const digits = trimmedPhone.replace(/\D/g, "");
    if (digits.length < 7) {
      setError("Please enter a valid phone number so we can text you back.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/reservations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          guests,
          day,
          time,
          name: trimmedName,
          phone: trimmedPhone,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        setError(data?.error?.message ?? "Could not save your booking. Please call us.");
        return;
      }

      setConfirmation({
        reference: data.reference,
        guests,
        day,
        time,
        name: trimmedName,
        phone: trimmedPhone,
      });
    } catch {
      setError("Connection issue — please try again or call (432) 555 0142.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="book"
      className="relative w-full bg-[#efe6d2] overflow-x-clip pt-[84px] sm:pt-[115px] lg:pt-[140px] pb-[100px] sm:pb-[125px] lg:pb-[150px] z-10"
      aria-labelledby="reservation-heading"
    >
      {/* Seamless Cobalt Right-Edge Ribbon SVG */}
      <svg
        className="hidden lg:block absolute inset-0 w-full h-full pointer-events-none z-0 overflow-visible"
        viewBox="0 0 1425 1077"
        preserveAspectRatio="none"
        fill="none"
        aria-hidden="true"
      >
        <path
          data-draw-on-scroll
          d={RIBBON_PATHS.reservationRight}
          stroke="#0d3f87"
          strokeWidth="28"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>

      <div className="relative z-10 w-full max-w-[1425px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Heading */}
        <h2
          id="reservation-heading"
          data-reveal-up
          className="font-display text-[#0d3f87] uppercase text-[clamp(80px,13vw,190px)] leading-[0.88] tracking-normal mb-10 sm:mb-12 lg:mb-14"
        >
          Pull up a chair
        </h2>

        {/* Interactive 8 Spindle Chair Row */}
        <div
          className="grid grid-cols-4 md:grid-cols-8 gap-x-2 sm:gap-x-3 lg:gap-x-4 gap-y-5 mb-8 lg:mb-10"
          role="group"
          aria-label="Choose number of chairs from 1 to 8"
        >
          {CHAIR_IMAGES.map((chair, idx) => {
            const seatNumber = idx + 1;
            const active = seatNumber <= guests;
            return (
              <button
                key={seatNumber}
                type="button"
                onClick={() => setGuests(seatNumber)}
                aria-label={`Set table for ${seatNumber} ${seatNumber === 1 ? "guest" : "guests"}`}
                aria-pressed={active}
                className="group relative flex items-end justify-center cursor-pointer focus:outline-none transition-transform duration-300 hover:-translate-y-1.5"
              >
                <img
                  src={chair.src}
                  alt=""
                  width={577}
                  height={860}
                  className={`w-full max-w-[155px] h-auto select-none transition-all duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    active
                      ? "opacity-100 scale-100 chair-shadow"
                      : "opacity-[0.22] grayscale brightness-100 contrast-75 scale-[0.96] group-hover:opacity-45"
                  }`}
                />
              </button>
            );
          })}
        </div>

        {/* Counter Row */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-10 lg:mb-12">
          <div className="flex items-center gap-4 sm:gap-5">
            <button
              type="button"
              onClick={handleDecrement}
              disabled={guests <= 1}
              aria-label="Remove one guest"
              className="w-[46px] h-[46px] sm:w-[48px] sm:h-[48px] rounded-full border border-[#0d3f87]/35 text-[#0d3f87] flex items-center justify-center hover:bg-[#0d3f87] hover:text-[#efe6d2] disabled:opacity-35 disabled:hover:bg-transparent disabled:hover:text-[#0d3f87] transition-colors cursor-pointer disabled:cursor-not-allowed"
            >
              <MinusIcon />
            </button>

            <p
              aria-live="polite"
              className="font-display text-[#0d3f87] uppercase text-[48px] sm:text-[60px] lg:text-[68px] leading-none min-w-[220px] sm:min-w-[260px] text-center"
            >
              Table for {guests}
            </p>

            <button
              type="button"
              onClick={handleIncrement}
              disabled={guests >= 8}
              aria-label="Add one guest"
              className="w-[46px] h-[46px] sm:w-[48px] sm:h-[48px] rounded-full border border-[#0d3f87]/35 text-[#0d3f87] flex items-center justify-center hover:bg-[#0d3f87] hover:text-[#efe6d2] disabled:opacity-35 disabled:hover:bg-transparent disabled:hover:text-[#0d3f87] transition-colors cursor-pointer disabled:cursor-not-allowed"
            >
              <PlusIcon />
            </button>
          </div>

          <p className="text-[#5f5d59] text-[14px] leading-[1.4] tracking-[-0.02em] max-w-[240px] md:text-right">
            More than eight? The whole room is on the Catering page.
          </p>
        </div>

        {/* Reservation Form or Confirmation State */}
        {confirmation ? (
          <div className="bg-white/75 rounded-[18px] p-6 sm:p-8 border border-[#0d3f87]/15 max-w-[720px]">
            <p className="font-display text-[#0d3f87] uppercase text-[40px] sm:text-[48px] leading-none mb-2">
              Seat saved, {confirmation.name.split(" ")[0]}
            </p>
            <p className="text-[#0d3f87] text-[16px] leading-[1.5] mb-4">
              Table for <strong>{confirmation.guests}</strong> on{" "}
              <strong>{confirmation.day}</strong> at <strong>{confirmation.time}</strong>.
              We&rsquo;ll text <strong>{confirmation.phone}</strong> shortly to confirm.
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <span className="inline-flex items-center px-3.5 py-1.5 rounded-full bg-[#f1c840] text-[#0d3f87] text-[13px] font-medium">
                Ref: {confirmation.reference}
              </span>
              <button
                type="button"
                onClick={() => {
                  setConfirmation(null);
                  setName("");
                  setPhone("");
                }}
                className="text-[14px] text-[#0d3f87] underline underline-offset-4 hover:opacity-75 cursor-pointer"
              >
                Book another table
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-4 sm:gap-x-5 lg:gap-x-6 gap-y-5 mb-7 lg:mb-8">
              {/* Day */}
              <div className="flex flex-col gap-2">
                <label
                  htmlFor="res-day"
                  className="text-[13px] font-medium text-[#0d3f87] tracking-[-0.02em]"
                >
                  Day
                </label>
                <select
                  id="res-day"
                  value={day}
                  onChange={(e) => setDay(e.target.value)}
                  className="otto-select w-full h-[58px] rounded-[12px] bg-white/60 border border-[#0d3f87]/10 px-4 text-[16px] text-[#0d3f87] focus:bg-white/85 focus:border-[#0d3f87]/40 transition-colors cursor-pointer"
                >
                  {days.map((d) => (
                    <option key={d} value={d}>
                      {d}
                    </option>
                  ))}
                </select>
              </div>

              {/* Time */}
              <div className="flex flex-col gap-2">
                <label
                  htmlFor="res-time"
                  className="text-[13px] font-medium text-[#0d3f87] tracking-[-0.02em]"
                >
                  Time
                </label>
                <select
                  id="res-time"
                  value={time}
                  onChange={(e) => setTime(e.target.value)}
                  className="otto-select w-full h-[58px] rounded-[12px] bg-white/60 border border-[#0d3f87]/10 px-4 text-[16px] text-[#0d3f87] focus:bg-white/85 focus:border-[#0d3f87]/40 transition-colors cursor-pointer"
                >
                  {RESERVATION_TIMES.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
              </div>

              {/* Name */}
              <div className="col-span-2 lg:col-span-1 flex flex-col gap-2">
                <label
                  htmlFor="res-name"
                  className="text-[13px] font-medium text-[#0d3f87] tracking-[-0.02em]"
                >
                  Your name
                </label>
                <input
                  id="res-name"
                  type="text"
                  autoComplete="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="First and last"
                  className="w-full h-[58px] rounded-[12px] bg-white/60 border border-[#0d3f87]/10 px-4 text-[16px] text-[#0d3f87] placeholder:text-[#5f5d59]/60 focus:bg-white/85 focus:border-[#0d3f87]/40 transition-colors"
                />
              </div>

              {/* Phone */}
              <div className="col-span-2 lg:col-span-1 flex flex-col gap-2">
                <label
                  htmlFor="res-phone"
                  className="text-[13px] font-medium text-[#0d3f87] tracking-[-0.02em]"
                >
                  Phone
                </label>
                <input
                  id="res-phone"
                  type="tel"
                  autoComplete="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="(432) 555 0199"
                  className="w-full h-[58px] rounded-[12px] bg-white/60 border border-[#0d3f87]/10 px-4 text-[16px] text-[#0d3f87] placeholder:text-[#5f5d59]/60 focus:bg-white/85 focus:border-[#0d3f87]/40 transition-colors"
                />
              </div>
            </div>

            {error && (
              <p
                role="alert"
                className="mb-5 text-[14px] font-medium text-[#b53222]"
              >
                {error}
              </p>
            )}

            <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6">
              <RollButton
                type="submit"
                label={submitting ? "Booking..." : "Book this table"}
                variant="cobalt"
                size="lg"
                className={submitting ? "opacity-75 pointer-events-none" : ""}
              />
              <p className="text-[#5f5d59] text-[14px] leading-[1.4] tracking-[-0.02em]">
                No deposit. We text you back to say yes.{" "}
                <a
                  href="tel:+14325550142"
                  className="text-[#0d3f87] underline underline-offset-4 hover:opacity-75 whitespace-nowrap"
                >
                  Or call (432) 555 0142
                </a>
              </p>
            </div>
          </form>
        )}
      </div>
    </section>
  );
}
