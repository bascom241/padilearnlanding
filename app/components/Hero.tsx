import { PhoneFrame } from "./PhoneFrame";

export function Hero() {
  return (
    <section id="hero" className="mx-auto max-w-6xl px-6 pb-20 pt-16 sm:pt-24">
      <div className="flex flex-col items-center gap-16 md:flex-row md:items-center md:gap-12">
        <div className="flex-1 text-center md:text-left">
          <h1 className="text-4xl font-bold leading-[1.05] tracking-tight text-brand-ink sm:text-5xl lg:text-6xl">
            Learning hits different with your Padi.
          </h1>
          <p className="mx-auto mt-6 max-w-md text-lg leading-8 text-brand-muted md:mx-0">
            Bite-sized courses, live instructor workshops, and a feed that keeps your
            whole cohort connected — all in one app.
          </p>

          <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center md:justify-start">
            <a
              href="#showcase"
              className="w-full rounded-full bg-brand-ink px-7 py-3.5 text-center text-sm font-bold text-white transition-opacity hover:opacity-90 sm:w-auto"
            >
              Explore the App
            </a>
            <a
              href="#features"
              className="w-full rounded-full border border-brand-border px-7 py-3.5 text-center text-sm font-bold text-brand-ink transition-colors hover:border-brand-ink sm:w-auto"
            >
              See What&apos;s Inside
            </a>
          </div>
        </div>

        <div className="flex flex-1 justify-center">
          <PhoneFrame
            video={{ src: "/screenshots/demo.mp4", poster: "/screenshots/demo-poster.jpg" }}
            alt="Padilearn app demo"
            priority
          />
        </div>
      </div>
    </section>
  );
}
