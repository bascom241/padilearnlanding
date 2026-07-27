import Image from "next/image";
import Link from "next/link";

const navLinks = [
  { label: "Features", href: "#features" },
  { label: "Inside the app", href: "#showcase" },
  { label: "Community", href: "#community" },
  { label: "Waitlist", href: "#waitlist" },
];

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-brand-border bg-white/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <a href="#top" className="flex items-center">
          <Image
            src="/logo.png"
            alt="Padilearn"
            width={140}
            height={40}
            className="logo-on-light h-6 w-auto"
            priority
          />
        </a>

        <nav className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-brand-ink/80 transition-colors hover:text-brand-ink"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <Link
            href="/login"
            className="hidden text-sm font-bold text-brand-ink/80 hover:text-brand-ink sm:inline"
          >
            Log in
          </Link>
          <Link
            href="/register"
            className="rounded-full bg-brand-ink px-5 py-2.5 text-sm font-bold text-white transition-opacity hover:opacity-90"
          >
            Get Started
          </Link>
        </div>
      </div>
    </header>
  );
}
