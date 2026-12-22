"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Mail,
  Lock,
  Eye,
  EyeOff,
  ArrowLeft,
  UserPlus,
  Car,
} from "lucide-react";

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();

    if (!email || !password) {
      setMessage("Please enter your email and password.");
      return;
    }

    setMessage(
      "Login form submitted for preview. Authentication is not connected yet."
    );
  };

  const handleGoogleLogin = () => {
    setMessage(
      "Google login is a preview only. Google authentication is not connected."
    );
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-gray-950 px-4 py-6">
      <div className="w-full max-w-md">
        <Link
          href="/"
          className="mb-4 inline-flex items-center gap-2 text-sm text-gray-300 hover:text-yellow-400"
        >
          <ArrowLeft size={18} />
          Back to Home
        </Link>

        <div className="rounded-3xl border border-gray-800 bg-gray-900 p-5 shadow-2xl sm:p-8">
          {/* Logo */}
          <Link href="/" className="mb-5 flex justify-center">
            <Image
              src="/logocabsfix.png"
              alt="CabsFix Logo"
              width={180}
              height={65}
              priority
              className="h-14 w-auto object-contain"
            />
          </Link>

          {/* Google Login */}
          <button
            type="button"
            onClick={handleGoogleLogin}
            className="flex w-full items-center justify-center gap-3 rounded-xl border border-gray-700 bg-gray-800 py-3 font-semibold text-white transition hover:bg-gray-700"
          >
            <svg viewBox="0 0 48 48" className="h-5 w-5" aria-hidden="true">
              <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z" />
              <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.75 7.18l7.28 5.65c4.25-3.92 6.51-9.7 6.51-17.3z" />
              <path fill="#FBBC05" d="M10.53 28.59A14.4 14.4 0 0 1 9.75 24c0-1.59.27-3.13.76-4.59l-7.98-6.19A23.9 23.9 0 0 0 0 24c0 3.87.93 7.53 2.56 10.78l7.97-6.19z" />
              <path fill="#34A853" d="M24 48c6.47 0 11.9-2.13 15.87-5.8l-7.28-5.65c-2.02 1.35-4.6 2.15-8.59 2.15-6.26 0-11.57-4.22-13.46-9.91l-7.98 6.19C6.51 43.62 14.62 48 24 48z" />
            </svg>
            Continue with Google
          </button>

          {message && (
            <p
              role="status"
              className="mt-3 rounded-lg bg-gray-800 p-3 text-center text-sm text-gray-300"
            >
              {message}
            </p>
          )}

          {/* Login Form */}
          <form onSubmit={handleLogin} className="mt-5 space-y-4">
            <div>
              <label className="mb-2 block text-sm font-semibold text-gray-200">
                Email Address
              </label>

              <div className="relative">
                <Mail
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                  size={19}
                />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  className="w-full rounded-xl border border-gray-700 bg-gray-800 py-3 pl-12 pr-4 text-white outline-none placeholder:text-gray-500 focus:border-yellow-400 focus:ring-2 focus:ring-yellow-400/20"
                />
              </div>
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-gray-200">
                Password
              </label>

              <div className="relative">
                <Lock
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                  size={19}
                />
                <input
                  type={showPassword ? "text" : "password"}
                  required
                  minLength={6}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  className="w-full rounded-xl border border-gray-700 bg-gray-800 py-3 pl-12 pr-12 text-white outline-none placeholder:text-gray-500 focus:border-yellow-400 focus:ring-2 focus:ring-yellow-400/20"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-yellow-400"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between gap-2 text-xs sm:text-sm">
              <label className="flex items-center gap-2 text-gray-300">
                <input type="checkbox" className="accent-yellow-400" />
                Remember me
              </label>

              <button
                type="button"
                onClick={() =>
                  setMessage("Password recovery is not connected yet.")
                }
                className="font-semibold text-yellow-400 hover:text-yellow-300"
              >
                Forgot Password?
              </button>
            </div>

            {/* Login and Sign Up Side by Side */}
            <div className="grid grid-cols-2 gap-3 pt-1">
              <button
                type="submit"
                className="rounded-xl bg-yellow-400 py-3 font-bold text-gray-950 transition hover:bg-yellow-300"
              >
                Login
              </button>

              <Link
                href="/signup"
                className="flex items-center justify-center gap-2 rounded-xl border border-yellow-400 py-3 text-sm font-bold text-yellow-400 transition hover:bg-yellow-400 hover:text-gray-950"
              >
                <UserPlus size={17} />
                Sign Up
              </Link>
            </div>
          </form>

          {/* Horizontal Divider */}
          <div className="my-5 border-t border-gray-700" />

          {/* Become a Driver */}
          <Link
            href="/become-a-driver"
            className="flex w-full items-center justify-center gap-2 rounded-xl border border-gray-700 py-3 text-sm font-semibold text-gray-200 transition hover:border-yellow-400 hover:text-yellow-400"
          >
            <Car size={19} />
            Become a Driver
          </Link>
        </div>

        <p className="mt-4 text-center text-xs text-gray-500">
          © {new Date().getFullYear()} CabsFix. All rights reserved.
        </p>
      </div>
    </main>
  );
}