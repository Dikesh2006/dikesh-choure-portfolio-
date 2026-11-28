import type { Metadata } from "next";
import "@fontsource/space-grotesk/400.css";
import "@fontsource/space-grotesk/500.css";
import "@fontsource/space-grotesk/600.css";
import "@fontsource/space-grotesk/700.css";
import "@fontsource/syne/600.css";
import "@fontsource/syne/700.css";
import "@fontsource/syne/800.css";
import "@fontsource/manrope/400.css";
import "@fontsource/manrope/500.css";
import "@fontsource/manrope/600.css";
import "@fontsource/manrope/700.css";
import "@fontsource/jetbrains-mono/400.css";
import "@fontsource/jetbrains-mono/500.css";
import "./globals.css";
import { SmoothScrollProvider } from "@/components/SmoothScrollProvider";
import { CustomCursor } from "@/components/CustomCursor";

export const metadata: Metadata = {
  title: "Dikesh Choure — Full Stack Developer & Creative Web Engineer",
  description:
    "Portfolio of Dikesh Choure, a Computer Science Engineering student (2027) and aspiring Full Stack Developer building modern React, Next.js, and MERN applications.",
  keywords: [
    "Dikesh Choure",
    "Full Stack Developer",
    "MERN Stack Developer",
    "React Developer",
    "Next.js Portfolio",
    "Software Developer Bhopal",
  ],
  openGraph: {
    title: "Dikesh Choure — Full Stack Developer",
    description:
      "I build modern web applications, explore new technologies, and turn ideas into meaningful digital experiences.",
    type: "website",
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: "Dikesh Choure — Full Stack Developer",
    description:
      "Full Stack Developer & Computer Science Engineering student building modern digital experiences.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="bg-[#080808] text-[#F5F5F0] antialiased selection:bg-[#C8FF00] selection:text-[#080808]">
        {/* Subtle Global Film Grain */}
        <div
          aria-hidden="true"
          className="film-grain pointer-events-none fixed inset-0 z-[80]"
        />
        <SmoothScrollProvider>
          <CustomCursor />
          {children}
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
