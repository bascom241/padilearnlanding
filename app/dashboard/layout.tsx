"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { useAuth } from "@/lib/AuthContext";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const { profile, isLoading, isAuthenticated, logout } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      router.replace("/login");
    }
  }, [isLoading, isAuthenticated, router]);

  if (isLoading || !profile) {
    return (
      <div className="flex min-h-screen items-center justify-center text-sm text-brand-muted">
        Loading…
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-brand-surface">
      <header className="border-b border-brand-border bg-white">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
          <Link href="/dashboard" className="flex items-center gap-3">
            <Image src="/logo.png" alt="Padilearn" width={120} height={32} className="logo-on-light h-5 w-auto" />
          </Link>

          <div className="flex items-center gap-4">
            <div className="text-right">
              <p className="text-sm font-bold text-brand-ink">{profile.fullName}</p>
              <p className="text-xs capitalize text-brand-muted">{profile.role}</p>
            </div>
            <button
              onClick={logout}
              className="rounded-full border border-brand-border px-4 py-2 text-xs font-bold text-brand-ink hover:border-brand-ink"
            >
              Log out
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-6 py-10">{children}</main>
    </div>
  );
}
