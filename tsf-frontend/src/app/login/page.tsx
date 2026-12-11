"use client";

import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { Mail, Lock, Eye, EyeOff, ShieldCheck, ArrowLeft, AlertCircle } from "lucide-react";
import { adminApi } from "@/lib/admin-api";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [showPassword, setShowPassword] = React.useState(false);
  const [error, setError] = React.useState("");
  const [loading, setLoading] = React.useState(false);

  React.useEffect(() => {
    adminApi
      .me()
      .then(({ user }) => {
        if (user.role === "admin" || user.role === "staff") {
          router.replace("/admin");
        }
      })
      .catch(() => {
        // Not signed in yet
      });
  }, [router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const { user } = await adminApi.login(email.trim(), password);
      if (user.role === "admin" || user.role === "staff") {
        router.push("/admin");
      } else {
        router.push("/");
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Invalid email or password");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-trust-ribbon flex flex-col items-center justify-center px-4 py-12 relative overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 w-96 h-96 rounded-full bg-sky-400/15 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -left-24 w-80 h-80 rounded-full bg-sky-500/10 blur-3xl"
      />

      <div className="relative z-10 w-full max-w-[440px]">
        <div className="mb-6 text-center">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-display font-semibold text-sky-200 hover:text-white transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Back to TSF Website
          </Link>
        </div>

        <div className="bg-white rounded-2xl shadow-2xl border border-navy-100 overflow-hidden">
          {/* Top Navy Header */}
          <div className="bg-navy-900 px-8 pt-7 pb-6 text-center text-white">
            <div className="inline-flex items-center justify-center bg-white rounded-xl px-4 py-2.5 shadow-md mb-4">
              <Image
                src="/images/logo/TSF-LOGO.png"
                alt="Tarannum Saeed Foundation"
                width={96}
                height={56}
                className="h-11 w-auto object-contain"
              />
            </div>
            <h1 className="font-display text-xl font-bold text-white">
              TSF Governance &amp; Team Sign In
            </h1>
            <p className="text-xs text-sky-200/85 mt-1">
              Authorized Admin &amp; Staff Access Portal
            </p>
          </div>

          <form onSubmit={handleSubmit} className="p-7 sm:p-8 space-y-5">
            <div>
              <label htmlFor="login-email" className="block label-trust mb-1.5">
                Email Address
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  id="login-email"
                  type="email"
                  required
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@tarannumsaeedfoundation.org"
                  className="w-full h-11 pl-10 pr-3.5 rounded-lg border border-gray-300 text-sm text-navy-900 focus:outline-none focus:border-sky-500 focus:ring-2 focus:ring-sky-500/20"
                />
              </div>
            </div>

            <div>
              <label htmlFor="login-password" className="block label-trust mb-1.5">
                Password
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  id="login-password"
                  type={showPassword ? "text" : "password"}
                  required
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  className="w-full h-11 pl-10 pr-10 rounded-lg border border-gray-300 text-sm text-navy-900 focus:outline-none focus:border-sky-500 focus:ring-2 focus:ring-sky-500/20"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-navy-900 cursor-pointer"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {error && (
              <div className="p-3 rounded-lg bg-red-50 border border-red-200 text-red-700 text-xs font-medium flex items-start gap-2">
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{error}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full h-11 rounded-lg bg-navy-900 hover:bg-sky-600 text-white font-display font-bold text-sm shadow-md transition-colors disabled:opacity-60 cursor-pointer"
            >
              {loading ? "Signing In..." : "Sign In to Console"}
            </button>

            <p className="text-[11px] text-gray-500 text-center flex items-center justify-center gap-1.5 pt-2 border-t border-gray-100">
              <ShieldCheck className="w-3.5 h-3.5 text-sky-600 shrink-0" />
              JWT-authenticated session &bull; Role-based access enforced
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}
