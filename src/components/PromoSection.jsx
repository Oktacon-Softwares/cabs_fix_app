"use client";

import { Car } from "lucide-react";
export default function PromoSection({ onBookClick }) {
  const scrollToBooking = onBookClick;
  return (
      <section className="py-20 px-5">
        <div className="max-w-7xl mx-auto bg-yellow-400 rounded-3xl overflow-hidden relative">
          <div className="absolute right-0 top-0 opacity-10">
            <Car size={350} />
          </div>
          <div className="relative p-9 md:p-16 flex flex-col md:flex-row items-center justify-between gap-10">
            <div>
              <p className="text-xs font-black uppercase tracking-widest">Let's Get Moving</p>
              <h2 className="text-4xl md:text-5xl font-black mt-4 max-w-2xl">
                Your Next Journey Starts Here.
              </h2>
              <p className="mt-5 text-black/70 max-w-xl">
                Experience convenient, affordable, and comfortable rides with just a few clicks.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <button onClick={scrollToBooking} className="bg-black text-white px-7 py-4 rounded-xl font-bold hover:bg-gray-800 transition">
                Book Your Ride
              </button>
              <a href="#services" className="bg-white px-7 py-4 rounded-xl font-bold hover:bg-gray-100 transition">
                Explore Services
              </a>
            </div>
          </div>
        </div>
      </section>

  );
}
