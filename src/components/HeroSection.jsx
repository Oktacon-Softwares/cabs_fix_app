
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
  const [error, setError] = useState("");
  const [bookingSuccess, setBookingSuccess] = useState(false);

  const handleSubmitBooking = (e) => {
    e.preventDefault();
    setBookingSuccess(false);

    if (!pickup || !drop) {
      setError("Please select both pickup and drop-off locations.");
      return;
    }

    if (pickup.lat === drop.lat && pickup.lon === drop.lon) {
      setError("Pickup and drop-off locations must be different.");
      return;
    }

    setError("");
    setBookingSuccess(true);
  };

  const features = [
    { icon: ShieldCheck, label: "Safe & Secure" },
    { icon: Users, label: "Professional Drivers" },
    { icon: Clock, label: "24/7 Availability" },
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
    <section className="relative isolate overflow-hidden bg-slate-950 text-white">

      {/* Background Image */}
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

      {/* Dark Overlay */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-slate-950/95 via-slate-950/75 to-slate-950/50" />

      <div className="mx-auto grid max-w-7xl grid-cols-1 items-start gap-8 px-5 py-10 sm:px-6 sm:py-12 lg:grid-cols-2 lg:gap-10 lg:px-8 lg:py-12">

        {/* Hero Content */}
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
                <item.icon size={19} className="shrink-0 text-yellow-400" />
                {item.label}
              </div>
            ))}
          </div>

          {/* Buttons */}
          <div className="mt-7 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={handleBookClick}
              className="flex items-center gap-2 rounded-xl bg-yellow-400 px-6 py-3.5 font-bold text-black transition hover:bg-yellow-300"
            >
              Book Your Ride
              <ArrowUpRight size={19} />
            </button>

            <a
              href="#services"
              className="rounded-xl border border-white/40 px-6 py-3.5 font-semibold transition hover:bg-white/10"
            >
              Explore Services
            </a>
          </div>
        </motion.div>

        {/* Booking Widget */}
        <div
          id="booking"
          className="relative z-10 w-full min-w-0 scroll-mt-24"
        >
          <BookingWidget
            pickup={pickup}
            drop={drop}
            error={error}
            bookingSuccess={bookingSuccess}
            onSetPickup={setPickup}
            onSetDrop={setDrop}
            onSubmitBooking={handleSubmitBooking}
          />
        </div>

      </div>
    </section>
  );
}
