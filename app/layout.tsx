import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Manrope } from "next/font/google";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const jetbrains = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Settle — dump the chaos, get a plan",
  description:
    "Type it — or say it out loud. One messy stream, and Settle turns it into prioritized, time-estimated tasks scheduled across your week. Your calendar needs you to already know what, when, and how long. Settle figures that out for you.",
  openGraph: {
    title: "Settle — dump the chaos, get a plan",
    description:
      "Type it — or say it out loud. One messy stream, and Settle turns it into prioritized, time-estimated tasks scheduled across your week.",
    siteName: "Settle",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${manrope.variable} ${inter.variable} ${jetbrains.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
