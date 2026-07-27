import Link from "next/link";
import Image from "next/image";

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-brand-surface px-6 py-16">
      <Link href="/" className="mb-8">
        <Image src="/logo.png" alt="Padilearn" width={140} height={40} className="logo-on-light h-6 w-auto" />
      </Link>
      <div className="w-full max-w-sm rounded-2xl border border-brand-border bg-white p-8 shadow-[0_8px_30px_-12px_rgba(17,0,35,0.1)]">
        {children}
      </div>
    </div>
  );
}
