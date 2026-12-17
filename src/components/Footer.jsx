"use client";

import { Car, Phone, Mail, MapPin } from "lucide-react";
export default function Footer() {
  return (
      <footer id="contact" className="bg-[#101010] text-white pt-20 pb-8">
        <div className="max-w-7xl mx-auto px-5 lg:px-8">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-12 pb-14 border-b border-white/10">

            <div>
              <a href="#" className="flex items-center gap-2">
                <div className="w-10 h-10 bg-yellow-400 rounded-xl flex items-center justify-center">
                  <Car className="text-black" />
                </div>
                <span className="text-2xl font-black">Cabs<span className="text-yellow-400">Fix</span></span>
              </a>
              <p className="text-gray-400 text-sm leading-relaxed mt-6">
                Your trusted travel companion. Making every journey comfortable, affordable and convenient.
              </p>
              <div className="flex gap-3 mt-7">
                {[
                  { name: "Facebook", url: "https://facebook.com", icon: "f" },
                  { name: "Instagram", url: "https://instagram.com", icon: "◎" },
                  { name: "X", url: "https://x.com", icon: "𝕏" },
                ].map((social) => (
                  <a key={social.name} href={social.url} target="_blank" rel="noopener noreferrer" aria-label={social.name} className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-yellow-400 hover:text-black transition font-bold text-lg">
                    {social.icon}
                  </a>
                ))}
              </div>
            </div>

            <div>
              <h3 className="font-black text-lg mb-6">Quick Links</h3>
              <ul className="space-y-4 text-sm text-gray-400">
                {["Home", "About", "Services", "Fleet", "Contact"].map((item) => (
                  <li key={item}>
                    <a href={item === "Home" ? "#" : `#${item.toLowerCase()}`} className="hover:text-yellow-400 transition">{item}</a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-black text-lg mb-6">Our Services</h3>
              <ul className="space-y-4 text-sm text-gray-400">
                {["City Rides", "Airport Transfers", "Outstation Cabs", "Corporate Travel", "One-Way Trips"].map((item) => (
                  <li key={item}>
                    <a href="#services" className="hover:text-yellow-400 transition">{item}</a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-black text-lg mb-6">Contact Us</h3>
              <ul className="space-y-5 text-sm text-gray-400">
                <li className="flex gap-3 items-start">
                  <Phone size={18} className="text-yellow-400 shrink-0" />
                  +91 98765 34589
                </li>
                <li className="flex gap-3 items-start">
                  <Mail size={18} className="text-yellow-400 shrink-0" />
                  hello@cabflow.com
                </li>
                <li className="flex gap-3 items-start">
                  <MapPin size={18} className="text-yellow-400 shrink-0" />
                  Your Business Address, India
                </li>
              </ul>
              <p className="text-xs text-gray-500 mt-5">Replace contact details with verified business information.</p>
            </div>
          </div>

          <div className="flex flex-col md:flex-row justify-between items-center gap-5 pt-8 text-xs text-gray-500">
            <p>© {new Date().getFullYear()} cabsFix. All rights reserved.</p>
            <div className="flex flex-wrap justify-center gap-6">
              <a href="#contact" className="hover:text-yellow-400">Privacy Policy</a>
              <a href="#contact" className="hover:text-yellow-400">Terms & Conditions</a>
              <a href="#contact" className="hover:text-yellow-400">Cancellation Policy</a>
            </div>
          </div>
        </div>
      </footer>
  );
}
