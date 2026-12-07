import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/Header";
import { ThemeProvider } from "@/components/layout/ThemeProvider";

const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "A-28 | Nearby Salons & Instant Slot Booking",
  description: "Discover salons within 1 km, view live chair availability, and book free slots.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${jakarta.className} min-h-screen bg-[#F6F7FB] text-[#101828] antialiased dark:bg-[#0D0E12] dark:text-[#F9FAFB]`}
      >
        <ThemeProvider>
          <Header />
          <main className="mx-auto max-w-5xl px-4 py-5">{children}</main>
        </ThemeProvider>
      </body>
    </html>
  );
}
