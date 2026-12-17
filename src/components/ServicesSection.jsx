"use client";

import { motion } from "framer-motion";
import { ChevronRight, ArrowUpRight } from "lucide-react";
import { services, fadeUp } from "./data";
export default function ServicesSection() {
  return (
      <section id="services" className="py-24 bg-[#fafafa]">
        <div className="max-w-7xl mx-auto px-5 lg:px-8">
          <div className="flex flex-col md:flex-row md:justify-between md:items-end gap-5 mb-12">
            <div>
              <span className="text-yellow-600 font-bold uppercase tracking-widest text-xs">Our Services</span>
              <h2 className="text-4xl md:text-5xl font-black mt-3">Travel Your Way.</h2>
              <p className="text-gray-500 mt-4 max-w-xl">From everyday city rides to long-distance adventures, we have a ride for every occasion.</p>
            </div>
            <a href="#booking" className="font-bold flex items-center gap-2 hover:text-yellow-700">
              Book a Ride <ChevronRight size={19} />
            </a>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-7">
            {services.map((service, i) => (
              <motion.div
                key={service.title}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition group"
              >
                <div className="h-56 overflow-hidden relative">
                  <img src={service.image} alt={service.title} className="w-full h-full object-cover group-hover:scale-105 transition duration-500" />
                  <div className="absolute bottom-4 left-4 bg-yellow-400 p-3 rounded-xl">
                    <service.icon size={23} />
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-black">{service.title}</h3>
                  <p className="text-gray-500 text-sm mt-3 leading-relaxed">{service.description}</p>
                  <a href="#booking" className="inline-flex items-center gap-2 mt-6 font-bold text-sm text-yellow-700">
                    Explore More <ArrowUpRight size={17} />
                  </a>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
  );
}
