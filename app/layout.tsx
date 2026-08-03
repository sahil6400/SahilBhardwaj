import type { Metadata } from "next";
import { Space_Grotesk, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://my-portfolio-drab-phi-96.vercel.app"),
  title: "Sahil Bhardwaj | Full Stack Developer",
  description:
    "Sahil Bhardwaj is a full stack developer with 5+ years of experience delivering 40+ production web and mobile applications using React, Next.js, WordPress, CodeIgniter, Ionic, PHP, and Firebase.",
  keywords: [
    "Sahil Bhardwaj",
    "Full Stack Developer",
    "Full Stack Developer Ambala",
    "React Developer",
    "Next.js Developer",
    "WordPress Developer",
    "Ionic Developer",
    "PHP CodeIgniter Developer",
    "Mobile App Developer India",
  ],
  authors: [{ name: "Sahil Bhardwaj" }],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Sahil Bhardwaj | Full Stack Developer",
    description:
      "Professional portfolio of Sahil Bhardwaj showcasing 5+ years of web and app development experience, skills, and 40+ delivered projects.",
    type: "website",
    url: "https://my-portfolio-drab-phi-96.vercel.app/",
  },
  twitter: {
    card: "summary_large_image",
    title: "Sahil Bhardwaj | Full Stack Developer",
    description:
      "Full stack developer with 5+ years of experience delivering web and mobile applications.",
    creator: "@sahil6400",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable} font-body bg-ink-deep text-paper antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
