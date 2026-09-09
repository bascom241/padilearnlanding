"use client";

import { motion } from "framer-motion";
import { PhoneFrame } from "./PhoneFrame";

export function Hero() {
  return (
    <section id="hero" className="mx-auto max-w-6xl px-6 pb-20 pt-16 sm:pt-24 overflow-hidden">
      <div className="flex flex-col items-center gap-16 md:flex-row md:items-center md:gap-12">
        {/* TEXT CONTENT CONTAINER */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="flex-1 text-center md:text-left"
        >
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
            className="text-4xl font-bold leading-[1.05] tracking-tight text-brand-ink sm:text-5xl lg:text-6xl"
          >
            Learning hits different with your Padi.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3, ease: "easeOut" }}
            className="mx-auto mt-6 max-w-md text-lg leading-8 text-brand-muted md:mx-0"
          >
            Bite-sized courses, live instructor workshops, and a feed that keeps your
            whole cohort connected — all in one app.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4, ease: "easeOut" }}
            className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center md:justify-start"
          >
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
          </motion.div>
        </motion.div>

        {/* PHONE FRAME VISUAL */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 40 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3, ease: "easeOut" }}
          className="flex flex-1 justify-center"
        >
          <PhoneFrame
            video={{ src: "/screenshots/demo.mp4", poster: "/screenshots/demo-poster.jpg" }}
            alt="Padilearn app demo"
            priority
          />
        </motion.div>
      </div>
    </section>
  );
}