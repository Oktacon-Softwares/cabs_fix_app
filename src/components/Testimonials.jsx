
"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Star,
  ChevronLeft,
  ChevronRight,
  MapPin,
  Quote,
} from "lucide-react";

import { testimonials } from "./data";

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);

  if (!testimonials.length) return null;

  const currentTestimonial = testimonials[activeIndex];

  const showPrevious = () => {
    setActiveIndex((prev) =>
      prev === 0 ? testimonials.length - 1 : prev - 1
    );
  };

  const showNext = () => {
    setActiveIndex((prev) =>
      prev === testimonials.length - 1 ? 0 : prev + 1
    );
  };

  return (
    <section
      id="testimonials"
      className="bg-slate-950 py-24 text-white overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-5 lg:px-8">

        {/* SECTION HEADING */}
        <div className="text-center mb-14">
          <span className="text-yellow-400 font-bold text-xs tracking-widest uppercase">
            Customer Testimonials
          </span>

          <h2 className="text-4xl md:text-5xl font-black mt-3">
            What Our Customers Say.
          </h2>

          <p className="text-gray-400 mt-4 max-w-xl mx-auto">
            Discover what customers have to say about their travel experience
            with CabsFix.
          </p>
        </div>

        {/* TESTIMONIAL CARD */}
        <div className="max-w-4xl mx-auto relative">

          <AnimatePresence mode="wait">
            <motion.div
              key={currentTestimonial.id}
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -40 }}
              transition={{ duration: 0.35 }}
              className="bg-white text-gray-900 rounded-3xl p-7 sm:p-10 md:p-14 shadow-2xl"
            >

              {/* QUOTE ICON */}
              <div className="flex justify-center mb-6">
                <div className="w-14 h-14 rounded-2xl bg-yellow-100 flex items-center justify-center">
                  <Quote
                    size={28}
                    className="text-yellow-600"
                  />
                </div>
              </div>

              {/* STAR RATING */}
              <div
                className="flex justify-center gap-1 mb-6"
                aria-label={`${currentTestimonial.rating} out of 5 stars`}
              >
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star
                    key={star}
                    size={21}
                    className={
                      star <= currentTestimonial.rating
                        ? "fill-yellow-400 text-yellow-400"
                        : "text-gray-300"
                    }
                  />
                ))}
              </div>

              {/* CUSTOMER REVIEW */}
              <blockquote className="text-center">
                <p className="text-lg sm:text-xl md:text-2xl font-medium leading-relaxed text-gray-700">
                  "{currentTestimonial.review}"
                </p>
              </blockquote>

              {/* CUSTOMER PROFILE */}
              <div className="flex flex-col items-center mt-9">

                <img
                  src={currentTestimonial.image}
                  alt={`Profile of ${currentTestimonial.name}`}
                  className="w-20 h-20 rounded-full object-cover border-4 border-yellow-400 shadow-md"
                  loading="lazy"
                />

                <h3 className="font-black text-lg mt-4">
                  {currentTestimonial.name}
                </h3>

                <div className="flex items-center gap-1 text-sm text-gray-500 mt-2">
                  <MapPin size={15} className="text-yellow-600" />
                  {currentTestimonial.location}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* PREVIOUS AND NEXT BUTTONS */}
          {testimonials.length > 1 && (
            <div className="flex items-center justify-center gap-5 mt-8">

              <button
                type="button"
                onClick={showPrevious}
                aria-label="Previous testimonial"
                className="w-12 h-12 rounded-full border border-gray-600 flex items-center justify-center text-white hover:bg-yellow-400 hover:text-black hover:border-yellow-400 transition"
              >
                <ChevronLeft size={23} />
              </button>

              {/* SLIDER DOTS */}
              <div className="flex items-center gap-2">
                {testimonials.map((item, index) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveIndex(index)}
                    aria-label={`Show testimonial ${index + 1}`}
                    aria-current={activeIndex === index ? "true" : undefined}
                    className={`h-2.5 rounded-full transition-all duration-300 ${
                      activeIndex === index
                        ? "w-8 bg-yellow-400"
                        : "w-2.5 bg-gray-500 hover:bg-gray-300"
                    }`}
                  />
                ))}
              </div>

              <button
                type="button"
                onClick={showNext}
                aria-label="Next testimonial"
                className="w-12 h-12 rounded-full border border-gray-600 flex items-center justify-center text-white hover:bg-yellow-400 hover:text-black hover:border-yellow-400 transition"
              >
                <ChevronRight size={23} />
              </button>

            </div>
          )}
        </div>

        <p className="text-center text-gray-500 text-xs mt-8">
          Customer feedback should be published only with the customer's permission.
        </p>

      </div>
    </section>
  );
}
