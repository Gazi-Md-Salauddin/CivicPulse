
"use client";

import { useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { LockKeyhole, ShieldCheck, ArrowLeft } from "lucide-react";
import { authClient } from "@/lib/auth-client";

export default function ResetPasswordPage() {
  const searchParams = useSearchParams();
  const token = searchParams.get("token");

  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setError("");

    if (!token) {
      setError("Invalid or expired reset link.");
      return;
    }

    if (password.length < 8) {
      setError("Password must be at least 8 characters.");
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setLoading(true);

    try {
      const { error } = await authClient.resetPassword({
        newPassword: password,
        token,
      });

      if (error) {
        setError(error.message || "Unable to reset password.");
        return;
      }

      setSuccess(true);
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#F3F6FC] p-4">
      <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-7 shadow-xl sm:p-10">

        <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-teal-50 text-[#0F766E]">
          <LockKeyhole size={26} />
        </div>

        <p className="text-xs font-bold uppercase tracking-widest text-[#0F766E]">
          Account Security
        </p>

        <h1 className="mt-2 text-3xl font-extrabold text-slate-900">
          Reset Password
        </h1>

        <p className="mt-3 text-sm leading-6 text-slate-500">
          Create a new password for your CivicPulse account.
        </p>

        {!success && (
          <form onSubmit={handleSubmit} className="mt-8 space-y-5">
            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">
                New Password
              </label>

              <input
                type="password"
                required
                minLength={8}
                autoComplete="new-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter new password"
                className="h-12 w-full rounded-xl border border-slate-200 px-4 text-sm outline-none transition focus:border-[#0F766E] focus:ring-2 focus:ring-teal-50"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">
                Confirm Password
              </label>

              <input
                type="password"
                required
                minLength={8}
                autoComplete="new-password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Confirm new password"
                className="h-12 w-full rounded-xl border border-slate-200 px-4 text-sm outline-none transition focus:border-[#0F766E] focus:ring-2 focus:ring-teal-50"
              />
            </div>

            {error && (
              <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading || !token}
              className="h-12 w-full rounded-xl bg-[#0F766E] text-sm font-bold text-white transition hover:bg-[#115E59] disabled:opacity-60"
            >
              {loading ? "Resetting..." : "Reset Password"}
            </button>
          </form>
        )}

        {success && (
          <div className="mt-8 space-y-5">
            <div className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-4 text-sm text-emerald-700">
              Your password has been reset successfully. You can now sign in using your new password.
            </div>

            <Link
              href="/auth/login"
              className="flex h-12 w-full items-center justify-center rounded-xl bg-[#0F766E] text-sm font-bold text-white hover:bg-[#115E59]"
            >
              Go to Sign In
            </Link>
          </div>
        )}

        {!success && error && !token && (
          <Link
            href="/forgot-password"
            className="mt-5 flex items-center justify-center gap-2 text-sm font-semibold text-[#0F766E]"
          >
            <ArrowLeft size={16} />
            Request a new reset link
          </Link>
        )}

        <div className="mt-8 flex items-center justify-center gap-2 text-xs text-slate-400">
          <ShieldCheck size={14} />
          Secure Password Recovery
        </div>
      </div>
    </main>
  );
}
