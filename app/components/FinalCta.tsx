import Link from "next/link";

export function FinalCta() {
  return (
    <section id="cta" className="bg-brand-ink">
      <div className="mx-auto max-w-4xl px-6 py-24 text-center">
        <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
          Ready to learn with your Padi?
        </h2>
        <p className="mx-auto mt-4 max-w-md text-base leading-7 text-white/60">
          Join a cohort, follow a course, and see how far a little community can take
          your learning.
        </p>
        <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
          <Link
            href="/register"
            className="inline-block rounded-full bg-white px-8 py-3.5 text-sm font-bold text-brand-ink transition-opacity hover:opacity-90"
          >
            Create an Account
          </Link>
          <a
            href="#waitlist"
            className="inline-block rounded-full border border-white/20 px-8 py-3.5 text-sm font-bold text-white transition-colors hover:border-white"
          >
            Join the Waitlist
          </a>
        </div>
      </div>
    </section>
  );
}
