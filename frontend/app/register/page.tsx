"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useAuth } from "@/context/AuthContext";
import api from "@/lib/api";
import { BarChart3, Loader2 } from "lucide-react";

export default function RegisterPage() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await login(email);
    setLoading(false);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-6">
      <div className="w-full max-w-md space-y-8 animate-in fade-in zoom-in duration-500">
        <div className="text-center">
          <Link
            href="/"
            className="inline-flex items-center space-x-2 text-primary"
          >
            <BarChart3 className="w-8 h-8" />
            <span className="text-2xl font-bold text-foreground tracking-tight">
              FinanceTracker
            </span>
          </Link>
          <h2 className="mt-6 text-3xl font-extrabold text-foreground">
            Get Started
          </h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Create an enterprise-secure account
          </p>
        </div>
        <div className="bg-card border border-border p-8 rounded-3xl shadow-2xl">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-muted-foreground mb-2">
                Work Email
              </label>
              <input
                type="email"
                required
                placeholder="name@company.com"
                className="w-full h-12 px-4 bg-secondary/50 border border-border rounded-xl text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="w-full h-14 flex items-center justify-center bg-primary hover:bg-primary/90 text-primary-foreground font-semibold rounded-2xl transition-all active:scale-95 disabled:opacity-50 shadow-lg shadow-primary/20"
            >
              {loading ? (
                <Loader2 className="w-5 h-5 animate-spin" />
              ) : (
                "Continue with SSO"
              )}
            </button>
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-border"></div>
              </div>
              <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-card px-2 text-muted-foreground font-medium">
                  Scalekit Secure
                </span>
              </div>
            </div>
            <p className="text-center text-xs text-muted-foreground leading-relaxed">
              By continuing, you'll be redirected to your organization's secure
              sign-in page.
            </p>
          </form>
          <p className="mt-6 text-center text-sm text-neutral-500">
            Already have an account?{" "}
            <Link href="/login" className="text-primary hover:underline">
              Log in
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
