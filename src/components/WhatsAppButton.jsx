
"use client";

import { useEffect, useState } from "react";
import { MessageCircle, Car } from "lucide-react";

export default function WhatsAppButton({
  whatsappNumber = "919876534589",
  onBookClick,
}) {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  // Render nothing on the server; show buttons after hydration.
  if (!isMounted) return null;

  return (
    <>
      {/* WhatsApp floating button */}
      <a
        href={`https://wa.me/${whatsappNumber}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Contact us on WhatsApp"
       className="fixed bottom-24 right-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-green-500 text-white shadow-xl transition hover:scale-110 hover:bg-green-600 sm:bottom-24 sm:right-8"  >
        <MessageCircle size={28} />
      </a>

      {/* Mobile sticky booking button */}
      <div className="fixed bottom-0 left-0 right-0 z-40 border-t border-gray-200 bg-white p-3 md:hidden">
        <button
          type="button"
          onClick={onBookClick}
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-yellow-400 py-4 font-black text-black transition hover:bg-yellow-300"
        >
          <Car size={19} />
          Book Your Ride
        </button>
      </div>
    </>
  );
}
