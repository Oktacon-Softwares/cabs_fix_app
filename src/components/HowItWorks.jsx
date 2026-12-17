"use client";

import { motion } from "framer-motion";
import { steps } from "./data";
export default function HowItWorks() {
  return (
      <section className="py-24 bg-[#fafafa]">
        <div className="max-w-7xl mx-auto px-5 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-yellow-600 font-bold text-xs uppercase tracking-widest">Simple Process</span>
            <h2 className="text-4xl md:text-5xl font-black mt-3">How It Works.</h2>
            <p className="text-gray-500 mt-4">Your ride is just four easy steps away.</p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 relative">
            {steps.map((step, i) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.12 }}
                className="text-center relative"
              >
                <div className="w-20 h-20 rounded-2xl bg-yellow-400 flex items-center justify-center mx-auto shadow-lg">
                  <step.icon size={32} />
                </div>
                <span className="inline-block mt-5 text-xs font-black text-yellow-700 tracking-widest">STEP 0{i + 1}</span>
                <h3 className="text-xl font-black mt-2">{step.title}</h3>
                <p className="text-gray-500 text-sm mt-3">{step.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
  );
}
