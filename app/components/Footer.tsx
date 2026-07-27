import Image from "next/image";

const columns = [
  {
    title: "Product",
    links: [
      { label: "Features", href: "#features" },
      { label: "Inside the app", href: "#showcase" },
      { label: "Community", href: "#community" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "#" },
      { label: "Contact", href: "#" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="bg-brand-ink text-white">
      <div className="mx-auto max-w-6xl px-6 py-16">
        <div className="flex flex-col gap-12 md:flex-row md:justify-between">
          <div className="max-w-xs">
            <Image src="/logo.png" alt="Padilearn" width={140} height={40} className="h-7 w-auto" />
            <p className="mt-4 text-sm leading-6 text-white/60">
              A mobile learning community — bite-sized courses, live workshops, and a feed
              that keeps your cohort connected.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-12">
            {columns.map((column) => (
              <div key={column.title}>
                <h3 className="text-xs font-bold uppercase tracking-wider text-white/40">
                  {column.title}
                </h3>
                <ul className="mt-4 space-y-3">
                  {column.links.map((link) => (
                    <li key={link.label}>
                      <a href={link.href} className="text-sm text-white/80 hover:text-white">
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-16 border-t border-white/10 pt-8 text-sm text-white/40">
          © {new Date().getFullYear()} Padilearn. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
