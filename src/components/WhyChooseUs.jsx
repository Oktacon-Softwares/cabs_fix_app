"use client";

import { features } from "./data";
export default function WhyChooseUs() {
  return (
      <section id="about" className="bg-[#111827] text-white py-24">
        <div className="max-w-7xl mx-auto px-5 lg:px-8 grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <span className="text-yellow-400 font-bold text-xs tracking-widest uppercase">Why RideFlow</span>
            <h2 className="text-4xl md:text-5xl font-black mt-4 leading-tight">
              More Than A Ride.
              <br />
              It's An Experience.
            </h2>
            <p className="text-gray-400 mt-6 leading-relaxed max-w-lg">
              We believe every journey should be comfortable, convenient and stress-free. Our platform is designed around your travel needs.
            </p>

            <div className="grid sm:grid-cols-2 gap-7 mt-12">
              {features.map((feature) => (
                <div key={feature.title} className="flex gap-4">
                  <div className="w-12 h-12 rounded-xl bg-yellow-400/15 flex items-center justify-center shrink-0">
                    <feature.icon className="text-yellow-400" size={24} />
                  </div>
                  <div>
                    <h3 className="font-bold">{feature.title}</h3>
                    <p className="text-sm text-gray-400 mt-2 leading-relaxed">{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=1000"
              alt="Premium luxury vehicle"
              className="rounded-3xl w-full h-[520px] object-cover"
            />
            <div className="absolute -bottom-7 -left-5 md:-left-10 bg-yellow-400 text-black rounded-2xl p-6 shadow-xl">
              <p className="text-4xl font-black">24/7</p>
              <p className="font-semibold text-sm mt-1">Travel Assistance</p>
            </div>
          </div>
        </div>
      </section>
  );
}
