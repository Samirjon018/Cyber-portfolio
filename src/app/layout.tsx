import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { LanguageProvider } from "@/components/LanguageProvider";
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
  title: {
    default: "Samirjon Abdurakhimov — Cyber Portfolio v2",
    template: "%s | Samirjon OS v2.0",
  },
  description:
    "Interaktiv GSAP kiber-portfolio: sichqoncha bilan tortiladigan laboratoriya, loyihalar live preview oynasi va @Samirjon018 jonli GitHub statistikasi.",
  keywords: [
    "Samirjon Abdurakhimov",
    "Cyber Portfolio",
    "Next.js",
    "TypeScript",
    "GSAP",
    "Tailwind CSS",
    "FastAPI",
    "Samirjon018",
  ],
  authors: [{ name: "Samirjon Abdurakhimov", url: "https://github.com/Samirjon018" }],
  creator: "Samirjon Abdurakhimov",
  openGraph: {
    title: "Samirjon Abdurakhimov — Cyber Portfolio v2",
    description:
      "Interaktiv xonalar, GSAP animatsiyalar, loyihalar preview oynasi va jonli GitHub telemetriyasi.",
    type: "website",
    locale: "uz_UZ",
    siteName: "SAMIRJON // OS v2.0",
  },
  twitter: {
    card: "summary_large_image",
    title: "Samirjon Abdurakhimov — Cyber Portfolio v2",
    description:
      "Interaktiv xonalar, GSAP animatsiyalar, loyihalar preview oynasi va jonli GitHub telemetriyasi.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="uz" className="dark">
      <body
        className={`${geistSans.variable} ${geistMono.variable} bg-[#050811] text-slate-100 antialiased`}
      >
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}