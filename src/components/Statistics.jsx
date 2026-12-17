"use client";

import { stats } from "./data";
export default function Statistics() {
  return (
      <section className="bg-black py-16 text-white">
        <div className="max-w-7xl mx-auto px-5 grid grid-cols-2 lg:grid-cols-4 gap-10 text-center">
          {stats.map((stat) => (
            <div key={stat.label}>
              <h3 className="text-4xl md:text-5xl text-yellow-400 font-black">{stat.number}</h3>
              <p className="text-gray-400 mt-3 text-sm">{stat.label}</p>
            </div>
          ))}
        </div>
        <p className="text-center text-xs text-gray-500 mt-8">Demo statistics — replace with verified company data before publishing.</p>
      </section>
  );
}
