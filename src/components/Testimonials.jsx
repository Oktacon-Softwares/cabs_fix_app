"use client";

import { useState } from "react";
import { testimonials } from "./data";

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);

  const currentTestimonial = testimonials?.[activeIndex];

  if (!currentTestimonial) return null;

  return (
    <section className="py-20">
      <div className="max-w-3xl mx-auto text-center">
        <p className="text-xl font-medium">
          "{currentTestimonial.text}"
        </p>

        <h3 className="mt-6 font-bold">
          {currentTestimonial.name}
        </h3>

        <p>{currentTestimonial.role}</p>

        <div className="flex justify-center gap-4 mt-6">
          <button
            onClick={() =>
              setActiveIndex(
                (prev) =>
                  (prev - 1 + testimonials.length) % testimonials.length
              )
            }
          >
            Previous
          </button>

          <button
            onClick={() =>
              setActiveIndex(
                (prev) => (prev + 1) % testimonials.length
              )
            }
          >
            Next
          </button>
        </div>
      </div>
    </section>
  );
}