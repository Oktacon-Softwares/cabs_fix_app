
"use client";

import { motion } from "framer-motion";
import {
  Navigation,
  CalendarDays,
  Clock,
  Users,
  ArrowLeftRight,
  Car,
  ArrowUpRight,
} from "lucide-react";

import LocationAutocomplete from "./LocationAutocomplete";
import dynamic from "next/dynamic";

const BookingMap = dynamic(() => import("./BookingMap"), {
  ssr: false,
  loading: () => (
    <div className="flex h-[220px] items-center justify-center rounded-2xl bg-gray-100 text-sm text-gray-500">
      Loading map...
    </div>
  ),
});

export default function BookingWidget({
  pickup,
  drop,
  date,
  time,
  passengers,
  selectedCab,
  error,
  bookingSuccess,
  onSetPickup,
  onSetDrop,
  onSetDate,
  onSetTime,
  onSetPassengers,
  onSetSelectedCab,
  onSwapLocations,
  onSubmitBooking,
}) {
  const now = new Date();

  const today = [
    now.getFullYear(),
    String(now.getMonth() + 1).padStart(2, "0"),
    String(now.getDate()).padStart(2, "0"),
  ].join("-");

  return (
    <motion.div
      initial={{ opacity: 0, x: 40 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.7 }}
      className="rounded-3xl bg-white p-5 text-gray-900 shadow-2xl sm:p-6"
    >
      {/* Heading */}
      <div className="mb-5 flex items-center justify-between">
        <div>
          <h2 className="text-xl font-black sm:text-2xl">
            Find Your Ride
          </h2>
          <p className="mt-1 text-sm text-gray-500">
            Where would you like to go?
          </p>
        </div>

        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-yellow-100">
          <Car className="text-yellow-700" size={23} />
        </div>
      </div>

      <form onSubmit={onSubmitBooking} className="space-y-3">

        {/* Pickup */}
        <LocationAutocomplete
          label="PICKUP LOCATION"
          placeholder="Enter pickup address or landmark"
          value={pickup}
          onChange={onSetPickup}
        />

        {/* Drop-off */}
        <div className="relative">
          <button
            type="button"
            onClick={onSwapLocations}
            disabled={!pickup && !drop}
            className="absolute right-4 -top-3 z-10 rounded-full bg-yellow-400 p-2 shadow transition hover:bg-yellow-300 disabled:cursor-not-allowed disabled:opacity-50"
            title="Swap locations"
            aria-label="Swap locations"
          >
            <ArrowLeftRight size={15} />
          </button>

          <LocationAutocomplete
            label="DROP-OFF LOCATION"
            placeholder="Enter destination address or landmark"
            value={drop}
            onChange={onSetDrop}
            icon={Navigation}
            iconColor="text-red-500"
          />
        </div>

        {/* Date and time */}
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="mb-1.5 block text-xs font-bold text-gray-600">
              PICKUP DATE
            </label>

            <div className="flex items-center rounded-xl border border-gray-200 px-2">
              <CalendarDays size={16} className="shrink-0 text-yellow-600" />

              <input
                type="date"
                value={date}
                min={today}
                onChange={(event) => onSetDate(event.target.value)}
                className="w-full min-w-0 px-2 py-3.5 text-xs outline-none"
                required
              />
            </div>
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-bold text-gray-600">
              PICKUP TIME
            </label>

            <div className="flex items-center rounded-xl border border-gray-200 px-2">
              <Clock size={16} className="shrink-0 text-yellow-600" />

              <input
                type="time"
                value={time}
                onChange={(event) => onSetTime(event.target.value)}
                className="w-full min-w-0 px-2 py-3.5 text-xs outline-none"
                required
              />
            </div>
          </div>
        </div>

        {/* Passengers */}
        <div>
          <label className="mb-1.5 block text-xs font-bold text-gray-600">
            PASSENGERS
          </label>

          <div className="flex items-center rounded-xl border border-gray-200 px-3">
            <Users size={18} className="text-yellow-600" />

            <select
              value={passengers}
              onChange={(event) => onSetPassengers(event.target.value)}
              className="w-full bg-transparent px-3 py-3.5 text-sm outline-none"
            >
              {[1, 2, 3, 4, 5, 6, 7].map((number) => (
                <option key={number} value={number}>
                  {number} Passenger{number > 1 ? "s" : ""}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Vehicle selection */}
        <div>
          <label className="mb-2 block text-xs font-bold text-gray-600">
            SELECT YOUR RIDE
          </label>

          <div className="grid grid-cols-4 gap-2">
            {["Mini", "Sedan", "SUV", "Premium"].map((cab) => (
              <button
                key={cab}
                type="button"
                onClick={() => onSetSelectedCab(cab)}
                aria-pressed={selectedCab === cab}
                className={`rounded-xl border p-2.5 text-xs font-bold transition ${
                  selectedCab === cab
                    ? "border-yellow-500 bg-yellow-50 text-yellow-800"
                    : "border-gray-200 hover:border-yellow-300"
                }`}
              >
                <Car size={20} className="mx-auto mb-1.5" />
                {cab}
              </button>
            ))}
          </div>
        </div>

        {/* Validation */}
        {error && (
          <p
            role="alert"
            className="rounded-lg bg-red-50 p-3 text-sm text-red-600"
          >
            {error}
          </p>
        )}

        {bookingSuccess && (
          <p className="rounded-lg bg-green-50 p-3 text-sm text-green-700">
            Your booking request is ready. Continue in WhatsApp to confirm
            availability.
          </p>
        )}

        {/* Fare */}
        <div className="flex items-center justify-between rounded-xl bg-gray-50 p-3">
          <div>
            <p className="text-xs text-gray-500">Estimated fare</p>
            <p className="text-sm font-bold">Fare on request</p>
          </div>

          <span className="rounded-full bg-yellow-100 px-3 py-1 text-xs font-semibold text-yellow-800">
            No hidden charges
          </span>
        </div>

        {/* Submit */}
        <button
          type="submit"
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-yellow-400 py-3.5 font-black text-black transition hover:bg-yellow-300"
        >
          Search Cabs
          <ArrowUpRight size={19} />
        </button>

        <p className="text-center text-xs text-gray-400">
          Your booking request will be sent via WhatsApp.
        </p>
      </form>

      {/* Map moved outside the form */}
      <div className="mt-5 border-t border-gray-100 pt-4">
        <BookingMap pickup={pickup} drop={drop} />
      </div>
    </motion.div>
  );
}
