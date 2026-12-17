"use client";

import { useState } from "react";
import { Car, X, Menu } from "lucide-react";
export default function Navbar({ onBookClick }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const scrollToBooking = () => { setMenuOpen(false); onBookClick(); };
  return (
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-5 lg:px-8 h-20 flex items-center justify-between">

          <a href="#" className="flex items-center gap-2">
            <div className="w-11 h-11 bg-[#facc15] rounded-xl flex items-center justify-center">
              <Car size={27} strokeWidth={2.5} />
            </div>
            <div>
              <span className="text-2xl font-black tracking-tight">cabs<span className="text-[#eab308]">Fix</span></span>
              <p className="text-[10px] text-gray-500 tracking-[3px] uppercase">Move with comfort</p>
            </div>
          </a>

          <nav className="hidden lg:flex items-center gap-8 text-sm font-semibold text-gray-600">
            {["Home", "About", "Services", "Fleet", "Contact"].map((item) => (
              <a
                key={item}
                href={item === "Home" ? "#" : `#${item.toLowerCase()}`}
                className="hover:text-[#ca8a04] transition"
              >
                {item}
              </a>
            ))}
          </nav>

          <div className="hidden lg:flex items-center gap-3">
            <a href="#contact" className="text-sm font-semibold hover:text-yellow-600">
              Login / Sign Up
            </a>
            <a href="#contact" className="text-sm font-semibold border border-gray-200 px-4 py-3 rounded-full hover:border-yellow-400 transition">
              Become a Driver
            </a>
            <button
              onClick={onBookClick}
              className="bg-[#facc15] hover:bg-yellow-400 px-6 py-3 rounded-full font-bold text-sm transition shadow-sm"
            >
              Book a Ride
            </button>
          </div>

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="lg:hidden p-2 rounded-lg hover:bg-gray-100"
            aria-label="Toggle menu"
          >
            {menuOpen ? <X /> : <Menu />}
          </button>
        </div>

        {menuOpen && (
          <div className="lg:hidden bg-white border-t border-gray-100 p-5 space-y-4 shadow-xl">
            {["Home", "About", "Services", "Fleet", "Contact"].map((item) => (
              <a
                key={item}
                href={item === "Home" ? "#" : `#${item.toLowerCase()}`}
                onClick={() => setMenuOpen(false)}
                className="block font-semibold py-2"
              >
                {item}
              </a>
            ))}
            <button onClick={onBookClick} className="w-full bg-yellow-400 rounded-xl py-3 font-bold">
              Book a Ride
            </button>
          </div>
        )}
      </header>
  );
}
