import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { personal, siteUrl } from "@/data/personal";
import { MotionProvider } from "@/components/ui/MotionProvider";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

// Self-hosted variable fonts (SIL OFL): no network request to Google at build or run time.
const display = localFont({
  src: "../fonts/SpaceGrotesk.woff2",
  variable: "--font-space-grotesk",
  weight: "300 700",
  display: "swap",
});
const sans = localFont({
  src: "../fonts/Inter.woff2",
  variable: "--font-inter",
  weight: "100 900",
  display: "swap",
});
const mono = localFont({
  src: "../fonts/JetBrainsMono.woff2",
  variable: "--font-jetbrains-mono",
  weight: "100 800",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: personal.seoTitle,
  description: personal.seoDescription,
  applicationName: `${personal.name} Portfolio`,
  authors: [{ name: personal.name, url: personal.github }],
  keywords: [
    "Divesh Sharma",
    "Software Engineer",
    "Backend Developer",
    "Python",
    "FastAPI",
    "Distributed Systems",
    "React",
    "Next.js",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: `${personal.name} Portfolio`,
    title: personal.seoTitle,
    description: personal.seoDescription,
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: personal.seoTitle,
    description: personal.seoDescription,
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#090B0F",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable} ${mono.variable}`}>
      <body>
        <a
          href="#main"
          className="sr-only z-[60] rounded-md bg-accent px-4 py-2 font-medium text-bg focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
        >
          Skip to content
        </a>
        <MotionProvider>
          <Navbar />
          <main id="main">{children}</main>
          <Footer />
        </MotionProvider>
      </body>
    </html>
  );
}
