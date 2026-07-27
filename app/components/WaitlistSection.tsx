"use client";

import { useState } from "react";
import { joinWaitlist } from "@/lib/waitlistService";
import { getApiErrorMessage } from "@/lib/getApiErrorMessage";

export function WaitlistSection() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [error, setError] = useState("");

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setStatus("loading");
    setError("");
    try {
      await joinWaitlist(email);
      setStatus("success");
    } catch (err) {
      setError(getApiErrorMessage(err));
      setStatus("error");
    }
  };

  return (
    <section id="waitlist" className="mx-auto max-w-3xl px-6 py-24 text-center">
      <h2 className="text-3xl font-bold tracking-tight text-brand-ink sm:text-4xl">
        Join the waitlist
      </h2>
      <p className="mx-auto mt-4 max-w-md text-base leading-7 text-brand-muted">
        Be first to know when Padilearn opens up — and get early access to new cohorts
        and workshops.
      </p>

      {status === "success" ? (
        <p className="mx-auto mt-8 max-w-sm rounded-2xl bg-green-50 px-6 py-4 text-sm font-medium text-green-700">
          You&apos;re on the list — we&apos;ll be in touch.
        </p>
      ) : (
        <form onSubmit={handleSubmit} className="mx-auto mt-8 flex max-w-md flex-col gap-3 sm:flex-row">
          <input
            type="email"
            required
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="flex-1 rounded-full border border-brand-border bg-white px-5 py-3 text-sm text-brand-ink outline-none focus:border-brand-ink"
          />
          <button
            type="submit"
            disabled={status === "loading"}
            className="rounded-full bg-brand-ink px-6 py-3 text-sm font-bold text-white transition-opacity hover:opacity-90 disabled:opacity-50"
          >
            {status === "loading" ? "Joining…" : "Join Waitlist"}
          </button>
        </form>
      )}
      {status === "error" && <p className="mt-3 text-sm text-red-600">{error}</p>}
    </section>
  );
}
