import localFont from "next/font/local";

// Same Onest variable font used throughout the Padilearn mobile app —
// covers the full weight range (100-900) from a single file.
export const onest = localFont({
  src: "./fonts/Onest-Variable.ttf",
  weight: "100 900",
  variable: "--font-onest",
  display: "swap",
});
