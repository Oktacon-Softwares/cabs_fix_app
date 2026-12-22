
"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  ShieldCheck,
  Users,
  Clock,
  ArrowUpRight,
} from "lucide-react";

import { fadeUp } from "./data";
import BookingWidget from "./BookingWidget";

export default function HeroSection({ onBookClick }) {
  const [pickup, setPickup] = useState(null);
  const [drop, setDrop] = useState(null);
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
    setBookingSuccess(false);

    if (!pickup || !drop) {
      setError(
        "Please select both pickup and drop-off locations from the suggestions."
      );
      return;
    }

    if (pickup.lat === drop.lat && pickup.lon === drop.lon) {
      setError("Pickup and drop-off locations must be different.");
      return;
    }

    if (!date || !time) {
      setError("Please select your pickup date and time.");
      return;
    }

    setError("");

    const message = `Hello CabsFix! I want to book a cab.

Pickup: ${pickup.label}
Pickup coordinates: ${pickup.lat}, ${pickup.lon}

Drop: ${drop.label}
Drop coordinates: ${drop.lat}, ${drop.lon}

Date: ${date}
Time: ${time}
Passengers: ${passengers}
Cab: ${selectedCab}`;

    setBookingSuccess(true);

    window.open(
      `https://wa.me/919876534589?text=${encodeURIComponent(message)}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  const features = [
    { icon: ShieldCheck, label: "Safe & Secure" },
    { icon: Users, label: "Professional Drivers" },
    { icon: Clock, label: "24/7 Availability" },
  ];

  const benefits = [
    ["Premium Comfort", "Travel in style"],
    ["Easy Booking", "Quick reservations"],
    ["Flexible Travel", "Your schedule"],
    ["Customer First", "Support when needed"],
  ];

  const handleBookClick = () => {
    if (onBookClick) {
      onBookClick();
      return;
    }

    document.getElementById("booking")?.scrollIntoView({
      behavior: "smooth",
      block: "center",
    });
  };

  return (
    <>
      <section className="relative isolate overflow-hidden bg-slate-950 text-white">
        {/* Background image */}
        <div className="absolute inset-0 -z-20">
          <Image
            src="https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?w=2000&q=85"
            alt="Modern car driving on a city road"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center opacity-50"
          />
        </div>

        {/* Dark overlay */}
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-slate-950/95 via-slate-950/75 to-slate-950/50" />

        <div className="mx-auto grid max-w-7xl grid-cols-1 items-start gap-8 px-5 py-10 sm:px-6 sm:py-12 lg:grid-cols-2 lg:gap-10 lg:px-8 lg:py-12">
          {/* Hero content */}
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            transition={{ duration: 0.7 }}
            className="w-full lg:sticky lg:top-28 lg:pt-8"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-bold uppercase tracking-wider text-yellow-300 backdrop-blur-sm">
              <span className="h-2 w-2 rounded-full bg-yellow-400" />
              Your journey starts here
            </span>

            <h1 className="mt-5 text-4xl font-black leading-tight sm:text-5xl md:text-6xl xl:text-7xl">
              Your Ride,
              <br />
              Your <span className="text-yellow-400">Way.</span>
            </h1>

            <p className="mt-4 max-w-lg text-base leading-relaxed text-gray-200 sm:text-lg">
              Book reliable, comfortable, and affordable rides whenever you
              need them. Travel smarter with CabsFix.
            </p>

            {/* Features */}
            <div className="mt-6 flex flex-wrap gap-x-5 gap-y-3">
              {features.map((item) => (
                <div
                  key={item.label}
                  className="flex items-center gap-2 text-sm text-gray-100"
                >
                  <item.icon
                    size={19}
                    className="shrink-0 text-yellow-400"
                  />
                  {item.label}
                </div>
              ))}
            </div>

            {/* Buttons */}
            <div className="mt-7 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={handleBookClick}
                className="flex items-center gap-2 rounded-xl bg-yellow-400 px-6 py-3.5 font-bold text-black transition hover:bg-yellow-300 focus:outline-none focus:ring-2 focus:ring-yellow-300 focus:ring-offset-2 focus:ring-offset-slate-950"
              >
                Book Your Ride
                <ArrowUpRight size={19} />
              </button>

              <a
                href="#services"
                className="rounded-xl border border-white/40 px-6 py-3.5 font-semibold transition hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-white"
              >
                Explore Services
              </a>
            </div>
          </motion.div>

          {/* Booking widget */}
          <div
            id="booking"
            className="relative z-10 w-full min-w-0 scroll-mt-24"
          >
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
        </div>
      </section>

      {/* Benefits strip */}
      <section className="border-b border-gray-100 bg-white py-7">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-5 text-center md:grid-cols-4 lg:px-8">
          {benefits.map(([title, description]) => (
            <div key={title}>
              <h3 className="text-sm font-bold text-gray-900">
                {title}
              </h3>
              <p className="mt-1 text-xs text-gray-500">
                {description}
              </p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
