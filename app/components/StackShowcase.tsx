import { PhoneFrame } from "./PhoneFrame";

interface Panel {
  eyebrow: string;
  title: string;
  description: string;
  screenshot: string;
  background: string;
  textColor: string;
  mutedColor: string;
  reverse: boolean;
  anchor?: string;
}

const panels: Panel[] = [
  {
    eyebrow: "DASHBOARD",
    title: "Everything in one dashboard",
    description:
      "Jump into a live class, pick up a course, or check your timetable — your whole week starts from one home screen.",
    screenshot: "/screenshots/home.jpg",
    background: "#ffffff",
    textColor: "text-brand-ink",
    mutedColor: "text-brand-muted",
    reverse: false,
  },
  {
    eyebrow: "COMMUNITY",
    title: "A feed built for your cohort",
    description:
      "Share a quick win, ask a question, or tune into a live workshop your instructor is hosting — right alongside your course feed.",
    screenshot: "/screenshots/explore.jpg",
    background: "#f4f2f8",
    textColor: "text-brand-ink",
    mutedColor: "text-brand-muted",
    reverse: true,
    anchor: "community",
  },
  {
    eyebrow: "PROGRESS",
    title: "Progress that feels real",
    description:
      "Courses enrolled, lessons completed, hours logged — your growth, tracked automatically as you learn.",
    screenshot: "/screenshots/profile.jpg",
    background: "#110023",
    textColor: "text-white",
    mutedColor: "text-white/60",
    reverse: false,
  },
];

export function StackShowcase() {
  return (
    <section id="showcase" className="relative">
      {panels.map((panel) => (
        <div
          key={panel.title}
          id={panel.anchor}
          className="sticky top-0 flex min-h-screen items-center overflow-hidden"
          style={{ background: panel.background }}
        >
          <div
            className={`mx-auto flex w-full max-w-6xl flex-col items-center gap-12 px-6 py-20 md:gap-20 ${
              panel.reverse ? "md:flex-row-reverse" : "md:flex-row"
            }`}
          >
            <div className="flex-1 text-center md:text-left">
              <span className={`text-xs font-bold tracking-[0.2em] ${panel.mutedColor}`}>
                {panel.eyebrow}
              </span>
              <h3 className={`mt-3 text-3xl font-bold tracking-tight sm:text-4xl ${panel.textColor}`}>
                {panel.title}
              </h3>
              <p className={`mt-4 max-w-md text-base leading-7 ${panel.mutedColor} mx-auto md:mx-0`}>
                {panel.description}
              </p>
            </div>

            <div className="flex flex-1 justify-center">
              <PhoneFrame src={panel.screenshot} alt={panel.title} />
            </div>
          </div>
        </div>
      ))}
    </section>
  );
}
