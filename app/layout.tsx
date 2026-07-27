import type { Metadata } from "next";
import { onest } from "./fonts";
import { AuthProvider } from "@/lib/AuthContext";
import "./globals.css";

export const metadata: Metadata = {
  title: "Padilearn — Learn, connect, grow",
  description:
    "Padilearn is a mobile learning community: bite-sized courses, live instructor workshops, and a feed to keep your cohort connected.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${onest.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-white text-brand-ink">
        <AuthProvider>{children}</AuthProvider>
      </body>
    </html>
  );
}
