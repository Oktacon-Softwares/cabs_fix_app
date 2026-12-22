
"use client";

import dynamic from "next/dynamic";
import { MapPin, Navigation, Search } from "lucide-react";
import LocationAutocomplete from "./LocationAutocomplete";

const BookingMap = dynamic(() => import("./BookingMap"), {
  ssr: false,
  loading: () => (
    <div className="flex h-[220px] items-center justify-center rounded-xl bg-gray-100 text-sm text-gray-500">
      Loading map...
    </div>
  ),
});

export default function BookingWidget({
  pickup,
  drop,
  error,
  bookingSuccess,
  onSetPickup,
  onSetDrop,
  onSubmitBooking,
}) {
  return (
    <div className="w-full rounded-3xl border border-gray-200 bg-white p-5 shadow-2xl sm:p-6">

      {/* Heading */}
      <div className="mb-5">
        <h2 className="text-2xl font-extrabold text-gray-900">
          Find Your Ride
        </h2>
        <p className="mt-1 text-sm text-gray-500">
          Enter your pickup and destination.
        </p>
      </div>

      {/* Location Form */}
      <form onSubmit={onSubmitBooking} className="space-y-4">

        {/* Pickup Location */}
        <LocationAutocomplete
          label="Pickup Location"
          placeholder="Enter pickup location"
          value={pickup}
          onChange={onSetPickup}
          icon={MapPin}
          iconColor="text-green-600"
        />

        {/* Drop-off Location */}
        <LocationAutocomplete
          label="Drop-off Location"
          placeholder="Enter drop-off location"
          value={drop}
          onChange={onSetDrop}
          icon={Navigation}
          iconColor="text-red-500"
        />

        {/* Error Message */}
        {error && (
          <p className="rounded-lg bg-red-50 p-3 text-sm text-red-600">
            {error}
          </p>
        )}

        {/* Search Cabs */}
        <button
          type="submit"
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-yellow-400 py-4 font-extrabold text-gray-950 shadow-md transition hover:bg-yellow-300"
        >
          <Search size={20} />
          Search Cabs
        </button>

        {bookingSuccess && (
          <p className="rounded-lg bg-green-50 p-3 text-center text-sm font-medium text-green-700">
            Locations selected! Your route is displayed on the map.
          </p>
        )}
      </form>

      {/* Route Map */}
      <div className="mt-5 border-t border-gray-100 pt-5">
        <div className="mb-3 flex items-center gap-2">
          <MapPin size={18} className="text-yellow-600" />
          <h3 className="font-bold text-gray-800">Your Route Map</h3>
        </div>

        <div className="overflow-hidden rounded-xl border border-gray-200">
          <BookingMap pickup={pickup} drop={drop} />
        </div>
      </div>

    </div>
  );
}
