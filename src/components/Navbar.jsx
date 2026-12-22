"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { X, Menu, UserRound } from "lucide-react";

export default function Navbar({ onBookClick }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const scrollToBooking = () => {
    setMenuOpen(false);

    if (onBookClick) {
      onBookClick();
    } else {
      document.getElementById("booking")?.scrollIntoView({
        behavior: "smooth",
        block: "center",
      });
    }
  };

  return (
    <header className="sticky top-0 z-50 border-b border-gray-800 bg-gray-950 shadow-lg">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 lg:px-8">
        {/* Logo */}
        <Link
          href="/"
          onClick={() => setMenuOpen(false)}
          className="flex shrink-0 items-center"
        >
          <Image
            src="/logocabsfix.png"
            alt="CabsFix Logo"
            width={180}
            height={65}
            priority
            className="h-14 w-auto object-contain"
          />
        </Link>

        {/* Desktop Actions */}
        <div className="hidden items-center gap-6 lg:flex">
          <Link
            href="/login"
            className="flex items-center gap-1.5 text-sm font-bold text-gray-200 transition hover:text-yellow-400"
          >
            <UserRound size={17} />
            Login
          </Link>

          <button
            type="button"
            onClick={scrollToBooking}
            className="rounded-full bg-yellow-400 px-5 py-3 text-sm font-bold text-gray-950 shadow-sm transition hover:bg-yellow-300"
          >
            Book a Ride
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          className="rounded-lg p-2 text-white transition hover:bg-gray-800 lg:hidden"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={25} /> : <Menu size={25} />}
        </button>
      </div>

      {/* Mobile Navigation */}
      {menuOpen && (
        <div className="space-y-3 border-t border-gray-800 bg-gray-950 p-5 shadow-xl lg:hidden">
          <Link
            href="/login"
            onClick={() => setMenuOpen(false)}
            className="flex items-center justify-center gap-2 rounded-xl border border-gray-700 py-3 text-sm font-bold text-gray-200 transition hover:border-yellow-400 hover:text-yellow-400"
          >
            <UserRound size={17} />
            Login
          </Link>

          <button
            type="button"
            onClick={scrollToBooking}
            className="w-full rounded-xl bg-yellow-400 py-3.5 font-black text-gray-950 transition hover:bg-yellow-300"
          >
            Book a Ride
          </button>
        </div>
      )}
    </header>
  );
}