
"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  Mail,
  Lock,
  Eye,
  EyeOff,
  User,
  Phone,
  Store,
  MapPin,
} from "lucide-react";

const VENDORS_KEY = "cabsfix_vendors";
const ACCOUNTS_KEY = "cabsfix_vendor_accounts";
const CURRENT_VENDOR_KEY = "cabsfix_current_vendor";

export default function VendorAuthPage() {
  const router = useRouter();

  const [isRegister, setIsRegister] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [form, setForm] = useState({
    vendorName: "",
    ownerName: "",
    email: "",
    phone: "",
    city: "",
    password: "",
    confirmPassword: "",
    remember: false,
  });

  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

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

    if (loading) return;

    setLoading(true);

    try {
      const vendors = JSON.parse(
        localStorage.getItem(VENDORS_KEY) || "[]"
      );

      const accounts = JSON.parse(
        localStorage.getItem(ACCOUNTS_KEY) || "[]"
      );

      const email = form.email.trim().toLowerCase();
      const phone = form.phone.trim();

      if (isRegister) {
        if (phone.length !== 10) {
          setMessage("Please enter a valid 10-digit mobile number.");
          setLoading(false);
          return;
        }

        if (form.password.length < 6) {
          setMessage("Password must contain at least 6 characters.");
          setLoading(false);
          return;
        }

        if (form.password !== form.confirmPassword) {
          setMessage("Passwords do not match.");
          setLoading(false);
          return;
        }

        // Find the vendor already created by Admin.
        const vendor = vendors.find(
          (item) =>
            item.email?.trim().toLowerCase() === email &&
            item.phone?.replace(/\D/g, "") === phone
        );

        if (!vendor) {
          setMessage(
            "Vendor record not found. Please contact Admin to add your business first."
          );
          setLoading(false);
          return;
        }

        if (
          String(vendor.status).toLowerCase() !== "active"
        ) {
          setMessage(
            "Your vendor account is inactive. Please contact Admin."
          );
          setLoading(false);
          return;
        }

        const existingAccount = accounts.find(
          (account) =>
            account.vendorId === vendor.id ||
            account.email === email
        );

        if (existingAccount) {
          setMessage(
            "This vendor account is already registered. Please log in."
          );
          setLoading(false);
          return;
        }

        const newAccount = {
          vendorId: vendor.id,
          email,
          password: form.password,
          createdAt: new Date().toISOString(),
        };

        localStorage.setItem(
          ACCOUNTS_KEY,
          JSON.stringify([...accounts, newAccount])
        );

        setMessage(
          "Registration successful! You can now log in."
        );

        setForm((prev) => ({
          ...prev,
          password: "",
          confirmPassword: "",
        }));

        setIsRegister(false);
      } else {
        const account = accounts.find(
          (item) =>
            item.email === email &&
            item.password === form.password
        );

        if (!account) {
          setMessage("Invalid email or password.");
          setLoading(false);
          return;
        }

        const vendor = vendors.find(
          (item) => item.id === account.vendorId
        );

        if (!vendor) {
          setMessage(
            "Vendor record not found. Please contact Admin."
          );
          setLoading(false);
          return;
        }

        if (
          String(vendor.status).toLowerCase() !== "active"
        ) {
          setMessage(
            "Your vendor account is inactive. Please contact Admin."
          );
          setLoading(false);
          return;
        }

        localStorage.setItem(
          CURRENT_VENDOR_KEY,
          JSON.stringify({
            vendorId: vendor.id,
            email: vendor.email,
          })
        );

        router.push("/vendor");
      }
    } catch (error) {
      console.error("Vendor authentication error:", error);
      setMessage("Something went wrong. Please try again.");
    }

    setLoading(false);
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

          <h1 className="mb-2 text-center text-2xl font-bold">
            {isRegister ? "Vendor Registration" : "Vendor Login"}
          </h1>

          <p className="mb-7 text-center text-sm text-gray-400">
            {isRegister
              ? "Register using the details provided to Admin."
              : "Login to manage your vendor account."}
          </p>

          <form onSubmit={handleSubmit} className="space-y-5">
            {isRegister && (
              <>
                <div>
                  <label className="mb-2 block text-sm font-semibold">
                    Vendor / Company Name
                  </label>
                  <div className="relative">
                    <Store
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                      size={20}
                    />
                    <input
                      name="vendorName"
                      value={form.vendorName}
                      onChange={updateField}
                      required
                      placeholder="Enter vendor or company name"
                      className={inputClass}
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold">
                    Owner Name
                  </label>
                  <div className="relative">
                    <User
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                      size={20}
                    />
                    <input
                      name="ownerName"
                      value={form.ownerName}
                      onChange={updateField}
                      required
                      placeholder="Enter owner's full name"
                      className={inputClass}
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold">
                    Mobile Number
                  </label>
                  <div className="relative">
                    <Phone
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                      size={20}
                    />
                    <input
                      name="phone"
                      type="tel"
                      inputMode="numeric"
                      maxLength={10}
                      value={form.phone}
                      onChange={(e) =>
                        setForm((prev) => ({
                          ...prev,
                          phone: e.target.value
                            .replace(/\D/g, "")
                            .slice(0, 10),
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
                    <MapPin
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                      size={20}
                    />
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
              </>
            )}

            <div>
              <label className="mb-2 block text-sm font-semibold">
                Email Address
              </label>
              <div className="relative">
                <Mail
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                  size={20}
                />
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
                <Lock
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                  size={20}
                />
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
                  {showPassword ? (
                    <EyeOff size={20} />
                  ) : (
                    <Eye size={20} />
                  )}
                </button>
              </div>
            </div>

            {isRegister && (
              <div>
                <label className="mb-2 block text-sm font-semibold">
                  Confirm Password
                </label>
                <div className="relative">
                  <Lock
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                    size={20}
                  />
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
                    {showConfirmPassword ? (
                      <EyeOff size={20} />
                    ) : (
                      <Eye size={20} />
                    )}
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
              disabled={loading}
              className="w-full rounded-xl bg-yellow-400 px-4 py-4 font-bold text-gray-950 transition hover:bg-yellow-300 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading
                ? "Please wait..."
                : isRegister
                  ? "Register"
                  : "Login"}
            </button>
          </form>

          <div className="my-7 border-t border-gray-700" />

          <p className="text-center text-sm text-gray-400">
            {isRegister
              ? "Already have a vendor account?"
              : "Want to register your business?"}{" "}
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
