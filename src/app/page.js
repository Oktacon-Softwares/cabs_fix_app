
"use client";

import Link from "next/link";
import Navbar from "../components/Navbar";
import HeroSection from "../components/HeroSection";
import { ShieldCheck, Store, CarFront } from "lucide-react";

export default function HomePage() {
  const portals = [
    {
      name: "Admin",
      description: "Admin Panel",
      href: "/admin",
      Icon: ShieldCheck,
    },
    {
      name: "Vendor",
      description: "Vendor Portal",
      href: "/vendor/auth",
      Icon: Store,
    },
    {
      name: "Driver",
      description: "Driver Portal",
      href: "/driver/auth",
      Icon: CarFront,
    },
  ];

  return (
    <>
      <Navbar />
      <HeroSection />

      {/* Admin, Vendor and Driver Access */}
      <section className="bg-gray-950 px-4 py-10">
        <div className="mx-auto max-w-3xl">
          <div className="mb-7 text-center">
            <h2 className="text-xl font-bold text-white sm:text-2xl">
              CabsFix Portals
            </h2>
            <p className="mt-2 text-sm text-gray-400">
              Access your respective portal
            </p>
          </div>

          <div className="grid grid-cols-3 gap-3 sm:gap-6">
            {portals.map(({ name, description, href, Icon }) => (
              <Link
                key={name}
                href={href}
                className="group flex flex-col items-center justify-center gap-3 rounded-2xl border border-gray-800 bg-gray-900 px-2 py-6 transition hover:border-yellow-400 hover:bg-gray-800 sm:py-8"
              >
                <Icon
                  size={38}
                  className="text-yellow-400 transition group-hover:scale-110 sm:h-12 sm:w-12"
                />

                <div className="text-center">
                  <h3 className="font-bold text-white">
                    {name}
                  </h3>
                  <p className="mt-1 text-xs text-gray-400">
                    {description}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
