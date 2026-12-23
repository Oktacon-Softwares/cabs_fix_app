"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  Mail,
  Lock,
  Eye,
  EyeOff,
  User,
  Phone,
  MapPin,
  Car,
  CreditCard,
  BriefcaseBusiness,
} from "lucide-react";

const DRIVERS_KEY = "cabsfix_drivers";


export default function DriverAuthPage() {
  const [isRegister, setIsRegister] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [form, setForm] = useState({
    fullName: "",
    phone: "",
    email: "",
    city: "",
    licenseNumber: "",
    vehicleType: "",
    experience: "",
    password: "",
    confirmPassword: "",
    remember: false,
  });

  const [message, setMessage] = useState("");

  const updateField = (e) => {
    const { name, value, checked, type } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };


const handleSubmit = (e) => {
  e.preventDefault();
  setMessage("");

  if (isRegister) {
    if (form.phone.length !== 10) {
      setMessage("Please enter a valid 10-digit mobile number.");
      return;
    }

    if (form.password.length < 6) {
      setMessage("Password must contain at least 6 characters.");
      return;
    }

    if (form.password !== form.confirmPassword) {
      setMessage("Passwords do not match.");
      return;
    }

    try {
      const savedDrivers = JSON.parse(
        localStorage.getItem(DRIVERS_KEY) || "[]"
      );

      const existingDriver = savedDrivers.find(
        (driver) =>
          driver.phone === form.phone ||
          driver.email?.toLowerCase() === form.email.trim().toLowerCase()
      );

      if (existingDriver) {
        setMessage(
          "A driver account with this mobile number or email already exists."
        );
        return;
      }

      const newDriver = {
        id: Date.now(),
        name: form.fullName.trim(),
        phone: form.phone,
        email: form.email.trim().toLowerCase(),
        city: form.city.trim(),
        license: form.licenseNumber.trim(),
        vehicle: form.vehicleType,
        experience: form.experience,
        status: "Pending",
        documents: [],
        createdAt: new Date().toLocaleString("en-IN"),
      };

      localStorage.setItem(
        DRIVERS_KEY,
        JSON.stringify([...savedDrivers, newDriver])
      );

      setMessage(
        "Registration request submitted successfully! Your application is now Pending Admin Approval."
      );

      setForm({
        fullName: "",
        phone: "",
        email: "",
        city: "",
        licenseNumber: "",
        vehicleType: "",
        experience: "",
        password: "",
        confirmPassword: "",
        remember: false,
      });
    } catch (error) {
      console.error("Driver registration error:", error);
      setMessage(
        "Unable to submit your application. Please try again."
      );
    }
  } else {
    setMessage(
      "Driver login is currently a frontend preview. Authentication will be connected later."
    );
  }
};


  const inputClass =
    "w-full rounded-xl border border-gray-700 bg-gray-800 px-4 py-4 pl-12 text-white outline-none placeholder:text-gray-500 focus:border-yellow-400";

  return (
    <main className="min-h-screen bg-[#030712] px-4 py-5 text-white sm:px-6">
      <div className="mx-auto max-w-xl">
        <Link
          href="/"
          className="mb-5 inline-flex items-center gap-2 text-gray-300 transition hover:text-yellow-400"
        >
          <ArrowLeft size={19} />
          Back to Home
        </Link>

        <section className="rounded-[28px] border border-gray-800 bg-[#111827] px-5 py-8 shadow-2xl sm:px-10 sm:py-10">
          <div className="mb-8 flex justify-center">
            <Image
              src="/logocabsfix.png"
              alt="CabsFix Logo"
              width={190}
              height={70}
              priority
              className="h-14 w-auto object-contain"
            />
          </div>

          <div className="mb-7 text-center">
            <h1 className="text-2xl font-bold sm:text-3xl">
              Driver {isRegister ? "Registration" : "Login"}
            </h1>
            
          </div>

          {!isRegister && (
            <button
              type="button"
              onClick={() =>
                setMessage("Google sign-in is not connected yet.")
              }
              className="mb-7 flex w-full items-center justify-center gap-3 rounded-xl border border-gray-700 bg-gray-800 px-4 py-4 font-semibold transition hover:bg-gray-700"
            >
              <svg viewBox="0 0 48 48" className="h-6 w-6" aria-hidden="true">
                <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z" transform="translate(0 5)" />
                <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.25 5.48-4.73 7.18l7.64 5.92c4.46-4.12 7.13-10.2 7.13-17.57z" transform="translate(0 -2)" />
                <path fill="#FBBC05" d="M10.53 28.59a14.4 14.4 0 0 1 0-9.18l-7.98-6.19a24 24 0 0 0 0 21.56l7.98-6.19z" />
                <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.9-5.78l-7.64-5.92c-2.12 1.42-4.84 2.26-8.26 2.26-6.26 0-11.57-4.22-13.46-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z" />
              </svg>
              Continue with Google
            </button>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            {isRegister && (
              <>
                <div>
                  <label className="mb-2 block text-sm font-semibold">
                    Driver Full Name
                  </label>
                  <div className="relative">
                    <User className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                    <input
                      name="fullName"
                      value={form.fullName}
                      onChange={updateField}
                      required
                      placeholder="Enter your full name"
                      className={inputClass}
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold">
                    Mobile Number
                  </label>
                  <div className="relative">
                    <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                    <input
                      name="phone"
                      type="tel"
                      inputMode="numeric"
                      maxLength={10}
                      value={form.phone}
                      onChange={(e) =>
                        setForm((prev) => ({
                          ...prev,
                          phone: e.target.value.replace(/\D/g, "").slice(0, 10),
                        }))
                      }
                      required
                      placeholder="Enter 10-digit mobile number"
                      className={inputClass}
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold">
                    City
                  </label>
                  <div className="relative">
                    <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                    <input
                      name="city"
                      value={form.city}
                      onChange={updateField}
                      required
                      placeholder="Enter your city"
                      className={inputClass}
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold">
                    Driving Licence Number
                  </label>
                  <div className="relative">
                    <CreditCard className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                    <input
                      name="licenseNumber"
                      value={form.licenseNumber}
                      onChange={updateField}
                      required
                      placeholder="Enter driving licence number"
                      className={inputClass}
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold">
                    Vehicle Type
                  </label>
                  <div className="relative">
                    <Car className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                    <select
                      name="vehicleType"
                      value={form.vehicleType}
                      onChange={updateField}
                      required
                      className={`${inputClass} appearance-none`}
                    >
                      <option value="" disabled>Select vehicle type</option>
                      <option value="Hatchback">Hatchback</option>
                      <option value="Sedan">Sedan</option>
                      <option value="SUV">SUV</option>
                      <option value="Luxury">Luxury</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold">
                    Driving Experience
                  </label>
                  <div className="relative">
                    <BriefcaseBusiness className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                    <select
                      name="experience"
                      value={form.experience}
                      onChange={updateField}
                      required
                      className={`${inputClass} appearance-none`}
                    >
                      <option value="" disabled>Select experience</option>
                      <option value="Less than 1 year">Less than 1 year</option>
                      <option value="1-2 years">1-2 years</option>
                      <option value="3-5 years">3-5 years</option>
                      <option value="6-10 years">6-10 years</option>
                      <option value="More than 10 years">More than 10 years</option>
                    </select>
                  </div>
                </div>
              </>
            )}

            <div>
              <label className="mb-2 block text-sm font-semibold">
                Email Address
              </label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                <input
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={updateField}
                  required
                  placeholder="Enter your email"
                  className={inputClass}
                />
              </div>
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold">
                Password
              </label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                <input
                  name="password"
                  type={showPassword ? "text" : "password"}
                  value={form.password}
                  onChange={updateField}
                  required
                  placeholder="Enter your password"
                  className={`${inputClass} pr-12`}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-yellow-400"
                  aria-label="Toggle password visibility"
                >
                  {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>
            </div>

            {isRegister && (
              <div>
                <label className="mb-2 block text-sm font-semibold">
                  Confirm Password
                </label>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                  <input
                    name="confirmPassword"
                    type={showConfirmPassword ? "text" : "password"}
                    value={form.confirmPassword}
                    onChange={updateField}
                    required
                    placeholder="Confirm your password"
                    className={`${inputClass} pr-12`}
                  />
                  <button
                    type="button"
                    onClick={() =>
                      setShowConfirmPassword(!showConfirmPassword)
                    }
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-yellow-400"
                    aria-label="Toggle confirm password visibility"
                  >
                    {showConfirmPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                  </button>
                </div>
              </div>
            )}

            {!isRegister && (
              <div className="flex flex-wrap items-center justify-between gap-3 text-sm">
                <label className="flex items-center gap-2 text-gray-300">
                  <input
                    type="checkbox"
                    name="remember"
                    checked={form.remember}
                    onChange={updateField}
                    className="h-4 w-4 accent-yellow-400"
                  />
                  Remember me
                </label>

                <button
                  type="button"
                  onClick={() =>
                    setMessage("Forgot password is not connected yet.")
                  }
                  className="font-semibold text-yellow-400 hover:text-yellow-300"
                >
                  Forgot Password?
                </button>
              </div>
            )}

            {message && (
              <p
                role="status"
                className="rounded-lg border border-yellow-500/30 bg-yellow-400/10 p-3 text-sm text-yellow-300"
              >
                {message}
              </p>
            )}

            <button
              type="submit"
              className="w-full rounded-xl bg-yellow-400 px-4 py-4 font-bold text-gray-950 transition hover:bg-yellow-300"
            >
              {isRegister ? "Register" : "Login"}
            </button>
          </form>

          <div className="my-7 border-t border-gray-700" />

          <p className="text-center text-sm text-gray-400">
            {isRegister
              ? "Already have a driver account?"
              : "Want to become a CabsFix driver?"}{" "}
            <button
              type="button"
              onClick={() => {
                setIsRegister(!isRegister);
                setMessage("");
              }}
              className="font-semibold text-yellow-400 hover:text-yellow-300"
            >
              {isRegister ? "Login here" : "Register here"}
            </button>
          </p>
        </section>
      </div>
    </main>
  );
}