import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Nexus Market ? The Digital Marketplace",
  description: "Discover, trade, and showcase premium digital assets with futuristic style.",
  openGraph: {
    title: "Nexus Market ? The Digital Marketplace",
    description:
      "Discover, trade, and showcase premium digital assets with futuristic style.",
    type: "website",
    url: "https://agentic-5262c496.vercel.app",
  },
  metadataBase: new URL("https://agentic-5262c496.vercel.app"),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased min-h-screen relative overflow-x-clip`}
      >
        {/* Decorative background orbs */}
        <div className="pointer-events-none absolute -top-48 -left-40 h-96 w-96 rounded-full blur-3xl opacity-30" style={{
          background: "radial-gradient(closest-side, rgba(99,102,241,0.6), transparent)"
        }} />
        <div className="pointer-events-none absolute -top-32 right-[-6rem] h-[28rem] w-[28rem] rounded-full blur-3xl opacity-30" style={{
          background: "radial-gradient(closest-side, rgba(236,72,153,0.6), transparent)"
        }} />
        <div className="pointer-events-none absolute bottom-[-8rem] left-1/2 -translate-x-1/2 h-[26rem] w-[50rem] rounded-full blur-3xl opacity-25" style={{
          background: "radial-gradient(closest-side, rgba(34,197,94,0.55), transparent)"
        }} />

        <div className="noise-overlay" />

        <div className="relative z-10">
          {children}
        </div>
      </body>
    </html>
  );
}
