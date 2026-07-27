import { Video, BookOpen, TrendingUp, MessageCircle, ShieldCheck } from "lucide-react";

const values = [
  {
    icon: Video,
    color: "var(--brand-orange)",
    title: "Live workshops",
    description: "Join real-time audio sessions hosted by instructors — ask questions, get answers.",
  },
  {
    icon: BookOpen,
    color: "var(--brand-green)",
    title: "Structured courses",
    description: "Courses broken into modules and lessons that build on each other, not a wall of video.",
  },
  {
    icon: TrendingUp,
    color: "var(--brand-blue)",
    title: "Progress you can see",
    description: "Track completed lessons and hours logged so you always know where you stand.",
  },
  {
    icon: MessageCircle,
    color: "var(--brand-purple)",
    title: "A feed for your cohort",
    description: "Share wins, ask for help, and see what the rest of your cohort is building.",
  },
  {
    icon: ShieldCheck,
    color: "var(--brand-pink)",
    title: "Secure enrollment",
    description: "Enroll in free or paid courses with secure checkout — no spreadsheets, no DMs.",
  },
];

export function ValueGrid() {
  return (
    <section id="features" className="mx-auto max-w-6xl px-6 py-24">
      <div className="max-w-xl">
        <h2 className="text-3xl font-bold tracking-tight text-brand-ink sm:text-4xl">
          Everything a cohort needs, in one place
        </h2>
        <p className="mt-4 text-base leading-7 text-brand-muted">
          Padilearn brings courses, live sessions, and community into a single app —
          no juggling five different tools to run a cohort.
        </p>
      </div>

      <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {values.map(({ icon: Icon, color, title, description }) => (
          <div
            key={title}
            className="rounded-2xl border border-brand-border bg-white p-6 transition-shadow hover:shadow-[0_8px_30px_-12px_rgba(17,0,35,0.15)]"
          >
            <div
              className="flex h-11 w-11 items-center justify-center rounded-xl"
              style={{ backgroundColor: `${color}1a` }}
            >
              <Icon size={20} color={color} strokeWidth={2.25} />
            </div>
            <h3 className="mt-4 text-base font-bold text-brand-ink">{title}</h3>
            <p className="mt-2 text-sm leading-6 text-brand-muted">{description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
