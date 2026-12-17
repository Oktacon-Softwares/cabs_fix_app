
"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ShieldCheck, Users, Clock, ArrowUpRight } from "lucide-react";
import { fadeUp } from "./data";
import BookingWidget from "./BookingWidget";

export default function HeroSection({ onBookClick }) {
  const [pickup, setPickup] = useState("");
  const [drop, setDrop] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [passengers, setPassengers] = useState("1");
  const [selectedCab, setSelectedCab] = useState("Mini");
  const [error, setError] = useState("");
  const [bookingSuccess, setBookingSuccess] = useState(false);

  const handleSwapLocations = () => {
    setPickup(drop);
    setDrop(pickup);
  };

  const handleSubmitBooking = (e) => {
    e.preventDefault();

    if (!pickup || !drop || !date || !time) {
      setError("Please fill in all booking details.");
      return;
    }

    setError("");
    setBookingSuccess(true);

    const message = `Hello RideFlow! I want to book a cab.

Pickup: ${pickup}
Drop: ${drop}
Date: ${date}
Time: ${time}
Passengers: ${passengers}
Cab: ${selectedCab}`;

    window.open(
      `https://wa.me/919999999999?text=${encodeURIComponent(message)}`,
      "_blank"
    );
  };

  return (
    <>
      <section className="relative bg-[#111827] text-white">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?w=2000"
            alt="Premium car driving on a city road"
            className="w-full h-full object-cover opacity-35"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-black/35" />
        </div>

        <div className="relative max-w-7xl mx-auto px-5 lg:px-8 py-16 lg:py-24 grid lg:grid-cols-2 gap-12 items-center">

          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            transition={{ duration: 0.7 }}
          >
            <span className="inline-flex items-center gap-2 bg-white/10 border border-white/20 rounded-full px-4 py-2 text-xs font-bold tracking-wider uppercase text-yellow-300">
              <span className="w-2 h-2 bg-yellow-400 rounded-full" />
              Your journey starts here
            </span>

            <h1 className="text-5xl md:text-6xl xl:text-7xl font-black leading-[1.08] mt-7">
              Your Ride,
              <br />
              Your <span className="text-yellow-400">Way.</span>
            </h1>

            <p className="text-gray-300 text-lg leading-relaxed max-w-lg mt-6">
              Book reliable, comfortable, and affordable rides whenever you
              need them. Travel smarter with RideFlow.
            </p>

            <div className="flex flex-wrap gap-5 mt-8">
              {[
                { icon: ShieldCheck, label: "Safe & Secure" },
                { icon: Users, label: "Professional Drivers" },
                { icon: Clock, label: "24/7 Availability" },
              ].map((item) => (
                <div
                  key={item.label}
                  className="flex items-center gap-2 text-sm text-gray-200"
                >
                  <item.icon size={19} className="text-yellow-400" />
                  {item.label}
                </div>
              ))}
            </div>

            <div className="flex gap-4 mt-10">
              <button
                onClick={() => {
                  if (onBookClick) {
                    onBookClick();
                  } else {
                    document.getElementById("booking")?.scrollIntoView({
                      behavior: "smooth",
                    });
                  }
                }}
                className="bg-yellow-400 hover:bg-yellow-300 text-black font-bold px-7 py-4 rounded-xl transition flex items-center gap-2"
              >
                Book Your Ride <ArrowUpRight size={19} />
              </button>

              <a
                href="#services"
                className="border border-white/40 hover:bg-white/10 px-7 py-4 rounded-xl font-semibold transition"
              >
                Explore Services
              </a>
            </div>
          </motion.div>

          <BookingWidget
            pickup={pickup}
            drop={drop}
            date={date}
            time={time}
            passengers={passengers}
            selectedCab={selectedCab}
            error={error}
            bookingSuccess={bookingSuccess}
            onSetPickup={setPickup}
            onSetDrop={setDrop}
            onSetDate={setDate}
            onSetTime={setTime}
            onSetPassengers={setPassengers}
            onSetSelectedCab={setSelectedCab}
            onSwapLocations={handleSwapLocations}
            onSubmitBooking={handleSubmitBooking}
          />

        </div>
      </section>

      <section className="border-b border-gray-100 py-7">
        <div className="max-w-7xl mx-auto px-5 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {[
            ["Premium Comfort", "Travel in style"],
            ["Easy Booking", "Quick reservations"],
            ["Flexible Travel", "Your schedule"],
            ["Customer First", "Support when needed"],
          ].map(([title, desc]) => (
            <div key={title}>
              <h3 className="font-bold text-sm">{title}</h3>
              <p className="text-xs text-gray-500 mt-1">{desc}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
