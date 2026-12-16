
"use client";

import Image from "next/image";
import { CarFront, Ambulance, ArrowRight, Sparkles } from "lucide-react";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#050505] text-white overflow-hidden relative flex flex-col">

      {/* BACKGROUND EFFECTS */}
      <div className="absolute top-[-200px] left-1/2 -translate-x-1/2 w-[700px] h-[500px] bg-yellow-400/10 blur-[160px] rounded-full pointer-events-none" />

      <div className="absolute top-0 right-0 w-80 h-80 bg-yellow-400/[0.04] blur-[100px] rounded-full pointer-events-none" />

      {/* HEADER */}
      <header className="relative z-10 w-full px-6 py-7 flex justify-center">
        <Image
          src="/logocabsfix.png"
          alt="CabsFix"
          width={240}
          height={90}
          priority
          className="w-[190px] sm:w-[230px] h-auto object-contain"
        />
      </header>

      {/* MAIN CONTENT */}
      <section className="relative z-10 flex-1 flex items-center justify-center px-5 py-12">

        <div className="w-full max-w-5xl mx-auto text-center">

       

          {/* HEADING */}
          <h1 className="text-5xl sm:text-7xl lg:text-[100px] font-black tracking-[-4px] leading-[1.05]">
            Coming
            <span className="text-yellow-400"> Soon.</span>
          </h1>

          <p className="text-gray-400 text-base sm:text-xl max-w-2xl mx-auto mt-7 leading-8">
            We're building a smarter way to travel.
            One platform for your everyday rides and
            emergency ambulance transportation.
          </p>

          {/* SERVICES */}
          <div className="grid grid-cols-2 gap-4 sm:gap-7 max-w-2xl mx-auto mt-14">

            {/* CAB */}
            <div className="group bg-[#111111] border border-white/10 hover:border-yellow-400/50 rounded-2xl sm:rounded-3xl p-5 sm:p-8 transition-all duration-300">

              <div className="w-14 h-14 sm:w-20 sm:h-20 rounded-2xl bg-yellow-400/10 text-yellow-400 flex items-center justify-center mx-auto group-hover:bg-yellow-400 group-hover:text-black transition-all">
                <CarFront size={34} className="sm:hidden" />
                <CarFront size={45} className="hidden sm:block" />
              </div>

              <h2 className="text-lg sm:text-2xl font-bold mt-5">
                Cab Booking
              </h2>

              <p className="text-gray-500 text-xs sm:text-sm mt-2 leading-6">
                Rides for everyday travel.
              </p>

           
            </div>

            {/* AMBULANCE */}
            <div className="group bg-[#111111] border border-white/10 hover:border-yellow-400/50 rounded-2xl sm:rounded-3xl p-5 sm:p-8 transition-all duration-300">

              <div className="w-14 h-14 sm:w-20 sm:h-20 rounded-2xl bg-yellow-400/10 text-yellow-400 flex items-center justify-center mx-auto group-hover:bg-yellow-400 group-hover:text-black transition-all">
                <Ambulance size={34} className="sm:hidden" />
                <Ambulance size={45} className="hidden sm:block" />
              </div>

              <h2 className="text-lg sm:text-2xl font-bold mt-5">
                Ambulance
              </h2>

              <p className="text-gray-500 text-xs sm:text-sm mt-2 leading-6">
                Medical transportation.
              </p>

             
            </div>

          </div>

          {/* LAUNCH ANNOUNCEMENT */}
          <div className="mt-14 sm:mt-16">

            <div className="flex items-center justify-center gap-4 mb-5">
              <div className="h-px w-12 sm:w-20 bg-yellow-400/50" />
              <span className="text-yellow-400 text-xs sm:text-sm tracking-[5px] uppercase font-bold">
                Launching Soon
              </span>
              <div className="h-px w-12 sm:w-20 bg-yellow-400/50" />
            </div>

            <p className="text-gray-500 text-sm">
              A new journey in mobility is about to begin.
            </p>

          </div>

        </div>
      </section>

      {/* FOOTER */}
      <footer className="relative z-10 border-t border-white/[0.07] px-5 py-6">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">

          <p className="text-gray-600 text-xs">
            © {new Date().getFullYear()} CabsFix. All rights reserved.
          </p>

          <p className="text-gray-600 text-xs tracking-wider">
            MOVE SMART. TRAVEL SAFE.
          </p>

        </div>
      </footer>

    </main>
  );
}
