import type { Metadata } from "next";
import { Inter, Syne } from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/providers/Providers";
import { CustomCursor } from "@/components/_ui/CustomCursor";
import { Navbar } from "@/components/_ui/Navbar";
import { ScrollProgress } from "@/components/_ui/ScrollProgress";
import { CommandPalette } from "@/components/_ui/CommandPalette";
import { WorldBackground } from "@/components/_ui/WorldBackground";
import { personalInfo } from "@/data/portfolio";

// TODO: Replace with your actual deployed portfolio domain
const BASE_URL = "https://ameghts.dev";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const syne = Syne({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  title: {
    default: `${personalInfo.name} — ${personalInfo.roles[0]}`,
    template: `%s | ${personalInfo.name}`,
  },
  description: personalInfo.bio,
  keywords: [
    personalInfo.name,
    personalInfo.firstName,
    personalInfo.lastName,
    "Full Stack Developer",
    "React Developer",
    "Next.js Developer",
    "TypeScript Developer",
    "Node.js Developer",
    "Web Developer Portfolio",
    "Software Engineer",
    personalInfo.location,
  ],
  authors: [{ name: personalInfo.name, url: BASE_URL }],
  creator: personalInfo.name,
  openGraph: {
    type: "website",
    locale: "en_US",
    url: BASE_URL,
    title: `${personalInfo.name} — ${personalInfo.roles[0]}`,
    description: personalInfo.bio,
    siteName: `${personalInfo.name}`,
  },
  twitter: {
    card: "summary_large_image",
    title: `${personalInfo.name} — ${personalInfo.roles[0]}`,
    description: personalInfo.bio,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: BASE_URL,
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: personalInfo.name,
  url: BASE_URL,
  email: personalInfo.email,
  jobTitle: personalInfo.roles[0],
  description: personalInfo.bio,
  sameAs: [personalInfo.github, personalInfo.linkedin].filter(Boolean),
  knowsAbout: [
    "React",
    "Next.js",
    "TypeScript",
    "Node.js",
    "Full Stack Development",
    "Web Performance",
    "UI Engineering",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning className={`${inter.variable} ${syne.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="antialiased overflow-x-hidden">
        <Providers>
          <WorldBackground />
          <ScrollProgress />
          <CommandPalette />
          <CustomCursor />
          <Navbar />
          <main>{children}</main>
        </Providers>
      </body>
    </html>
  );
}
