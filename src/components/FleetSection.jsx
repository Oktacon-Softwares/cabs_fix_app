"use client";

import { Users, Luggage, Snowflake } from "lucide-react";
import { fleet } from "./data";
export default function FleetSection({ onSelectCab, onBookClick }) {
  return (
      <section id="fleet" className="py-24">
        <div className="max-w-7xl mx-auto px-5 lg:px-8">
          <div className="text-center mb-14">
            <span className="text-yellow-600 font-bold text-xs tracking-widest uppercase">Our Fleet</span>
            <h2 className="text-4xl md:text-5xl font-black mt-3">Find Your Perfect Ride.</h2>
            <p className="text-gray-500 mt-4">Comfort, space and style for every journey.</p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {fleet.map((car) => (
              <div key={car.name} className="border border-gray-100 rounded-2xl overflow-hidden hover:shadow-xl transition group">
                <div className="h-48 bg-gray-50 relative overflow-hidden">
                  <img src={car.image} alt={car.name} className="w-full h-full object-cover group-hover:scale-105 transition duration-500" />
                  <span className="absolute top-4 left-4 bg-yellow-400 rounded-full text-xs px-3 py-2 font-bold">
                    {car.tag}
                  </span>
                </div>
                <div className="p-5">
                  <h3 className="text-xl font-black">{car.name}</h3>
                  <p className="text-xs text-gray-500 mt-1">{car.model}</p>

                  <div className="border-y border-gray-100 py-4 my-4 space-y-3 text-sm text-gray-600">
                    <div className="flex justify-between">
                      <span className="flex items-center gap-2"><Users size={16} /> Capacity</span>
                      <b>{car.passengers}</b>
                    </div>
                    <div className="flex justify-between">
                      <span className="flex items-center gap-2"><Luggage size={16} /> Luggage</span>
                      <b>{car.luggage}</b>
                    </div>
                    <div className="flex justify-between">
                      <span className="flex items-center gap-2"><Snowflake size={16} /> AC</span>
                      <b>Available</b>
                    </div>
                  </div>

                  <div className="flex justify-between items-center mb-4">
                    <span className="text-xs text-gray-500">Starting from</span>
                    <b className="text-lg">{car.price}</b>
                  </div>

                  <button
                    onClick={() => {
                      onSelectCab(car.name === "Hatchback" ? "Mini" : car.name === "Luxury" ? "Premium" : car.name);
                      onBookClick();
                    }}
                    className="w-full bg-black text-white hover:bg-yellow-400 hover:text-black rounded-xl py-3 font-bold text-sm transition"
                  >
                    Book Now
                  </button>
                </div>
              </div>
            ))}
          </div>
          <p className="text-center text-xs text-gray-400 mt-6">All vehicle prices are illustrative placeholders and must be verified before launch.</p>
        </div>
      </section>
  );
}
