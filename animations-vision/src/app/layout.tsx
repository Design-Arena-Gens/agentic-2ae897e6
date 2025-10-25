import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

const siteTitle = "Aurora Animations Atelier";
const siteDescription =
  "Explore a gallery of kinetic storytelling techniques, immersive motion systems, and delightful interactions crafted for the modern web.";

export const metadata: Metadata = {
  title: siteTitle,
  description: siteDescription,
  applicationName: siteTitle,
  keywords: [
    "web animations",
    "motion design",
    "interactive storytelling",
    "motion UI",
    "three.js",
    "timeline animations",
    "micro-interactions",
  ],
  openGraph: {
    title: siteTitle,
    description: siteDescription,
    url: "https://agentic-2ae897e6.vercel.app",
    siteName: siteTitle,
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,
  },
  metadataBase: new URL("https://agentic-2ae897e6.vercel.app"),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-grid-radial`}
      >
        <div className="relative min-h-screen">
          <div className="pointer-events-none fixed inset-0 z-[-1] bg-noise-texture opacity-70" />
          {children}
        </div>
      </body>
    </html>
  );
}
