"use client";

import { ChevronDown } from "lucide-react";
import { faqs } from "./data";
import { useState } from "react";
export default function FAQSection({ activeFaq, onChangeActiveFaq }) {
  const [activeFaqIndex, setActiveFaqIndex] = useState(null);

  return (
      <section className="py-24">
        <div className="max-w-4xl mx-auto px-5">
          <div className="text-center mb-12">
            <span className="text-yellow-600 font-bold uppercase tracking-widest text-xs">FAQs</span>
            <h2 className="text-4xl font-black mt-3">Got Questions?</h2>
            <p className="text-gray-500 mt-3">Everything you need to know about booking with us.</p>
          </div>

          <div className="space-y-3">
            {faqs.map((faq, i) => (
              <div key={faq.q} className="border border-gray-200 rounded-xl overflow-hidden">
                <button
                  onClick={() => setActiveFaqIndex(activeFaqIndex === i ? -1 : i)}
                  className="w-full flex justify-between items-center p-5 text-left font-bold hover:bg-yellow-50 transition"
                  aria-expanded={activeFaqIndex === i}
                >
                  {faq.q}
                  <ChevronDown className={`transition ${activeFaqIndex === i ? "rotate-180 text-yellow-600" : ""}`} />
                </button>
                {activeFaqIndex === i && (
                  <div className="px-5 pb-5 text-sm leading-relaxed text-gray-500">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
  );
}
