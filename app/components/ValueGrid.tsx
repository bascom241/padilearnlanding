"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  Video,
  BookOpen,
  TrendingUp,
  MessageCircle,
  ShieldCheck,
  Volume2,
} from "lucide-react";

// --- DATA DEFINITION ---
const values = [
  {
    id: 1,
    icon: Video,
    category: "Live Sessions",
    title: "Interactive",
    heading: "Live workshops",
    description:
      "Join real-time audio sessions hosted by instructors — ask questions, get answers.",
    screenshot: "/0AI.mp4",
    color: "var(--brand-orange)",
    ringColor: "#ffb89f",
    reverse: false,
  },
  {
    id: 2,
    icon: BookOpen,
    category: "Curriculum",
    title: "Structured",
    heading: "Structured courses",
    description:
      "Courses broken into modules and lessons that build on each other, not a wall of video.",
    screenshot: "02.jpg",
    color: "var(--brand-green)",
    ringColor: "#8bd8bd",
    reverse: true,
  },
  {
    id: 3,
    icon: TrendingUp,
    category: "Analytics",
    title: "Tracking",
    heading: "Progress you can see",
    description:
      "Track completed lessons and hours logged so you always know where you stand.",
    screenshot: "03.jpg",
    color: "var(--brand-blue)",
    ringColor: "#9cc7f5",
    reverse: false,
  },
  {
    id: 4,
    icon: MessageCircle,
    category: "Community",
    title: "Feed",
    heading: "A feed for your cohort",
    description:
      "Share wins, ask for help, and see what the rest of your cohort is building.",
    screenshot: "/screenshots/home.jpg",
    color: "var(--brand-purple)",
    ringColor: "#d8b4fe",
    reverse: true,
  },
  {
    id: 5,
    icon: ShieldCheck,
    category: "Commerce",
    title: "Secure",
    heading: "Secure enrollment",
    description:
      "Enroll in free or paid courses with secure checkout — no spreadsheets, no DMs.",
    screenshot: "05.jpg",
    color: "var(--brand-pink)",
    ringColor: "#fbcfe8",
    reverse: false,
  },
];

// --- COMPONENT ---
export function ValueGrid() {
  const [activeIndex, setActiveIndex] = useState<number | null>(0);
  const [audioIndex, setAudioIndex] = useState<number | null>(null);

  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const handleScroll = () => {
      let closestIndex: number | null = null;
      let closestDistance = Infinity;

      cardRefs.current.forEach((card, index) => {
        if (!card) return;

        const rect = card.getBoundingClientRect();
        const cardCenter = rect.top + rect.height / 2;
        const viewportCenter = window.innerHeight / 2;
        const distance = Math.abs(cardCenter - viewportCenter);

        const isVisible = rect.bottom > 0 && rect.top < window.innerHeight;

        if (isVisible && distance < closestDistance) {
          closestDistance = distance;
          closestIndex = index;
        }
      });

      setActiveIndex(closestIndex);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const handleIconToggleAudio = (index: number) => {
    if (audioIndex === index) {
      setAudioIndex(null);
    } else {
      setAudioIndex(index);
    }
  };

  return (
    <section
      id="features"
      className="relative bg-[#f5f5f5] px-4 py-24 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-[1180px]">
        {/* Section Header */}
        <div className="mb-16 max-w-xl">
          <h2 className="text-3xl font-bold tracking-tight text-brand-ink sm:text-4xl">
            Everything a cohort needs, in one place
          </h2>
          <p className="mt-4 text-base leading-7 text-brand-muted">
            Padilearn brings courses, live sessions, and community into a
            single app — no juggling five different tools to run a cohort.
          </p>
        </div>

        {/* Sticky Cards Stack */}
        {values.map((value, index) => {
          const Icon = value.icon;
          const isVideo = value.screenshot?.endsWith(".mp4");
          const isActive = index === activeIndex;
          const hasAudio = index === audioIndex;

          return (
            <div
              key={value.id}
              ref={(el) => {
                cardRefs.current[index] = el;
              }}
              className={`
                sticky
                top-8
                min-h-[550px]
                sm:min-h-[600px]
                overflow-hidden
                rounded-[24px]
                border
                border-black/[0.06]
                bg-[#fafafa]
                shadow-[0_12px_50px_rgba(0,0,0,0.10)]
                ${index !== 0 ? "-mt-16 sm:-mt-24" : ""}
              `}
              style={{
                zIndex: index + 1,
              }}
            >
              <div
                className={`
                  grid
                  min-h-[550px]
                  sm:min-h-[600px]
                  grid-cols-1
                  lg:grid-cols-2
                  ${value.reverse ? "lg:[&>*:first-child]:order-2" : ""}
                `}
              >
                {/* TEXT CONTENT */}
                <div
                  className={`
                    relative
                    z-20
                    flex
                    flex-col
                    justify-center
                    px-6
                    py-10
                    sm:px-12
                    lg:px-14
                    xl:px-16
                    ${value.reverse ? "lg:order-2" : "lg:order-1"}
                  `}
                >
                  <div className="mb-4 sm:mb-6 flex items-center gap-3">
                    <div className="flex h-5 w-5 items-center justify-center">
                      <span
                        className="block h-3 w-3 rotate-45 rounded-[2px]"
                        style={{ backgroundColor: value.color }}
                      />
                    </div>
                    <span className="text-[14px] font-medium text-[#151515]">
                      {value.category}
                    </span>
                  </div>

                  <span
                    className="mb-3 sm:mb-5 text-[24px] sm:text-[28px] font-semibold tracking-[-0.04em]"
                    style={{ color: value.color }}
                  >
                    {value.title}
                  </span>

                  <h3 className="max-w-[510px] text-[34px] sm:text-[42px] lg:text-[52px] font-semibold leading-[1.07] tracking-[-0.055em] text-black">
                    {value.heading}
                  </h3>

                  <p className="mt-4 sm:mt-6 max-w-[510px] text-[16px] sm:text-[18px] lg:text-[20px] leading-[1.55] tracking-[-0.02em] text-[#777]">
                    {value.description}
                  </p>

                  <Link
                    href="/docs"
                    className="group mt-6 sm:mt-8 inline-flex w-fit items-center gap-2 text-[15px] font-semibold"
                    style={{ color: value.color }}
                  >
                    Learn more
                    <span className="transition-transform duration-300 group-hover:translate-x-1">
                      →
                    </span>
                  </Link>
                </div>

                {/* VISUAL AREA */}
                <div
                  className={`
                    relative
                    min-h-[350px]
                    sm:min-h-[450px]
                    overflow-hidden
                    lg:min-h-[600px]
                    ${value.reverse ? "lg:order-1" : "lg:order-2"}
                  `}
                >
                  {/* DECORATIVE RINGS (Scaled down on mobile via Tailwind utility classes) */}
                  <div
                    className="pointer-events-none absolute left-1/2 top-1/2 h-[320px] w-[320px] sm:h-[520px] sm:w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full border transition-all"
                    style={{ borderColor: value.ringColor }}
                  />
                  <div
                    className="pointer-events-none absolute left-1/2 top-1/2 h-[270px] w-[270px] sm:h-[430px] sm:w-[430px] -translate-x-1/2 -translate-y-1/2 rounded-full border transition-all"
                    style={{ borderColor: value.ringColor }}
                  />
                  <div
                    className="pointer-events-none absolute left-1/2 top-1/2 h-[220px] w-[220px] sm:h-[340px] sm:w-[340px] -translate-x-1/2 -translate-y-1/2 rounded-full border transition-all"
                    style={{ borderColor: value.ringColor }}
                  />

                  {/* MEDIA CONTAINER (220px on mobile, 340px on desktop) */}
                  <div className="absolute left-1/2 top-1/2 h-[220px] w-[220px] sm:h-[340px] sm:w-[340px] -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-full bg-black shadow-lg">
                    {isVideo ? (
                      <ManagedVideo
                        src={value.screenshot}
                        isActive={isActive}
                        hasAudio={hasAudio}
                      />
                    ) : (
                      <img
                        src={value.screenshot}
                        alt={value.heading}
                        className="h-full w-full object-cover"
                      />
                    )}
                  </div>

                  {/* FLOATING ICON (CLICKABLE FOR AUDIO IF VIDEO) */}
                  <div
                    onClick={() => isVideo && handleIconToggleAudio(index)}
                    className={`
                      absolute left-[12%] sm:left-[10%] top-[65%] sm:top-[68%] flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-full shadow-lg transition-transform
                      ${isVideo ? "cursor-pointer hover:scale-110 active:scale-95" : ""}
                    `}
                    style={{ backgroundColor: value.color }}
                    title={
                      isVideo
                        ? hasAudio
                          ? "Mute audio"
                          : "Play audio"
                        : undefined
                    }
                  >
                    <Icon size={18} color="#ffffff" strokeWidth={2.25} />
                  </div>

                  {/* Sound indicator badge */}
                  {isVideo && hasAudio && (
                    <div className="absolute left-[12%] sm:left-[10%] top-[80%] sm:top-[82%] flex items-center gap-1 rounded-full bg-black/70 px-2 py-0.5 sm:px-2.5 sm:py-0.5 text-[10px] sm:text-[11px] font-medium text-white backdrop-blur-sm animate-pulse">
                      <Volume2 size={12} />
                      <span>Sound On</span>
                    </div>
                  )}

                  <div className="absolute right-[12%] sm:right-[10%] top-[35%] sm:top-[38%] flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-full bg-white shadow-md">
                    <span className="text-base sm:text-lg text-[#999]">↗</span>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

// --------------------------------------------------
// VIDEO COMPONENT CONTROLLED BY PARENT STATE
// --------------------------------------------------
function ManagedVideo({
  src,
  isActive,
  hasAudio,
}: {
  src: string;
  isActive: boolean;
  hasAudio: boolean;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    if (isActive) {
      video.play().catch(() => {});
    } else {
      video.pause();
      video.currentTime = 0;
    }
  }, [isActive]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    video.muted = !hasAudio;
    if (hasAudio) {
      video.play().catch(() => {});
    }
  }, [hasAudio]);

  return (
    <video
      ref={videoRef}
      src={src}
      loop
      muted
      playsInline
      preload="metadata"
      className="h-full w-full object-cover"
    />
  );
}