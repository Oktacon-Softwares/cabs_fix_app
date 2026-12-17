"use client";

import { motion } from "framer-motion";
import { MapPin, Navigation, CalendarDays, Clock, Users, ArrowLeftRight, Car, ArrowUpRight } from "lucide-react";
export default function BookingWidget({ pickup, drop, date, time, passengers, selectedCab, error, bookingSuccess, onSetPickup, onSetDrop, onSetDate, onSetTime, onSetPassengers, onSetSelectedCab, onSwapLocations, onSubmitBooking }) {
  const today = new Date().toISOString().split("T")[0];
  return (
          <motion.div
            id="booking"
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            className="bg-white text-gray-900 rounded-3xl shadow-2xl p-6 md:p-8"
          >
            <div className="flex justify-between items-start mb-6">
              <div>
                
                <h2 className="text-2xl font-black mt-1">Find Your Ride</h2>
                <p className="text-sm text-gray-500 mt-1">Where would you like to go?</p>
              </div>
              <div className="w-12 h-12 rounded-xl bg-yellow-100 flex items-center justify-center">
                <Car className="text-yellow-700" size={25} />
              </div>
            </div>

            <form onSubmit={onSubmitBooking} className="space-y-4">

              <div className="relative">
                <label className="text-xs font-bold text-gray-600 mb-2 block">PICKUP LOCATION</label>
                <div className="flex items-center border border-gray-200 rounded-xl px-4 focus-within:border-yellow-500">
                  <MapPin size={19} className="text-green-600 shrink-0" />
                  <input
                    value={pickup}
                    onChange={(e) => onSetPickup(e.target.value)}
                    placeholder="Enter pickup location"
                    className="w-full py-4 px-3 outline-none text-sm"
                    required
                  />
                </div>
              </div>

              <div className="relative">
                <button
                  type="button"
                  onClick={onSwapLocations}
                  className="absolute right-4 -top-3 z-10 bg-yellow-400 hover:bg-yellow-300 rounded-full p-2 shadow"
                  title="Swap locations"
                  aria-label="Swap locations"
                >
                  <ArrowLeftRight size={15} />
                </button>

                <label className="text-xs font-bold text-gray-600 mb-2 block">DROP-OFF LOCATION</label>
                <div className="flex items-center border border-gray-200 rounded-xl px-4">
                  <Navigation size={19} className="text-red-500 shrink-0" />
                  <input
                    value={drop}
                    onChange={(e) => onSetDrop(e.target.value)}
                    placeholder="Enter destination"
                    className="w-full py-4 px-3 outline-none text-sm"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-bold text-gray-600 mb-2 block">PICKUP DATE</label>
                  <div className="flex items-center border border-gray-200 rounded-xl px-3">
                    <CalendarDays size={17} className="text-yellow-600 shrink-0" />
                    <input
                      type="date"
                      value={date}
                      min={today}
                      onChange={(e) => onSetDate(e.target.value)}
                      className="w-full min-w-0 py-4 px-2 text-xs outline-none"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs font-bold text-gray-600 mb-2 block">PICKUP TIME</label>
                  <div className="flex items-center border border-gray-200 rounded-xl px-3">
                    <Clock size={17} className="text-yellow-600 shrink-0" />
                    <input
                      type="time"
                      value={time}
                      onChange={(e) => onSetTime(e.target.value)}
                      className="w-full min-w-0 py-4 px-2 text-xs outline-none"
                      required
                    />
                  </div>
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-gray-600 mb-2 block">PASSENGERS</label>
                <div className="flex items-center border border-gray-200 rounded-xl px-4">
                  <Users size={19} className="text-yellow-600" />
                  <select
                    value={passengers}
                    onChange={(e) => onSetPassengers(e.target.value)}
                    className="w-full py-4 px-3 outline-none text-sm bg-transparent"
                  >
                    {[1, 2, 3, 4, 5, 6, 7].map((n) => (
                      <option key={n} value={n}>{n} Passenger{n > 1 ? "s" : ""}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-gray-600 mb-3 block">SELECT YOUR RIDE</label>
                <div className="grid grid-cols-4 gap-2">
                  {["Mini", "Sedan", "SUV", "Premium"].map((cab) => (
                    <button
                      key={cab}
                      type="button"
                      onClick={() => onSetSelectedCab(cab)}
                      className={`border rounded-xl p-3 text-xs font-bold transition ${
                        selectedCab === cab
                          ? "border-yellow-500 bg-yellow-50 text-yellow-800"
                          : "border-gray-200 hover:border-yellow-300"
                      }`}
                    >
                      <Car size={22} className="mx-auto mb-2" />
                      {cab}
                    </button>
                  ))}
                </div>
              </div>

              {error && (
                <p role="alert" className="text-red-600 text-sm bg-red-50 rounded-lg p-3">
                  {error}
                </p>
              )}

              {bookingSuccess && (
                <p className="text-green-700 text-sm bg-green-50 rounded-lg p-3">
                  Your booking request is ready. Continue in WhatsApp to confirm availability.
                </p>
              )}

              <div className="bg-gray-50 rounded-xl p-3 flex items-center justify-between">
                <div>
                  <p className="text-xs text-gray-500">Estimated fare</p>
                  <p className="font-bold text-sm">Fare on request</p>
                </div>
                <span className="text-xs bg-yellow-100 text-yellow-800 rounded-full px-3 py-1 font-semibold">
                  No hidden charges
                </span>
              </div>

              <button
                type="submit"
                className="w-full bg-yellow-400 hover:bg-yellow-300 text-black py-4 rounded-xl font-black flex justify-center items-center gap-2 transition"
              >
                Search Cabs <ArrowUpRight size={19} />
              </button>

              <p className="text-center text-xs text-gray-400">
                Your booking request will be sent via WhatsApp.
              </p>
            </form>
          </motion.div>
  );
}
