"use client";

import { MessageCircle, Car } from "lucide-react";
export default function WhatsAppButton({ whatsappNumber = "919876534589", onBookClick }) {
  return (
    <>
      <a href={`https://wa.me/${whatsappNumber}`} target="_blank" rel="noopener noreferrer" aria-label="Contact us on WhatsApp" className="fixed bottom-6 right-6 z-50 bg-green-500 hover:bg-green-600 text-white w-14 h-14 rounded-full flex items-center justify-center shadow-xl transition hover:scale-110">
        <MessageCircle size={28} />
      </a>
      <div className="fixed bottom-0 left-0 right-0 z-40 p-3 bg-white border-t border-gray-200 md:hidden">
        <button onClick={onBookClick} className="w-full bg-yellow-400 rounded-xl py-4 font-black flex justify-center items-center gap-2">
          <Car size={19} /> Book Your Ride
        </button>
      </div>
    </>
  );
}
