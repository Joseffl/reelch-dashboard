import type { Metadata } from "next";
import "./globals.css";
import { Toaster } from "@/components/toasts";

export const metadata: Metadata = {
  title: "Reelch | Performance advertising that rewards results",
  description:
    "Reelch connects Nigerian businesses with everyday promoters. Campaigns are funded in naira, AI verifies each post, and promoters earn for verified work.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}<Toaster /></body>
    </html>
  );
}
