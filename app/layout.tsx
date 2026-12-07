import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import "./editorial.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Razim Manzoor | Business Analysis, BI & Automation",
  description: "Commercial analysis, Power BI reporting, SQL/Python validation, workflow automation, and client systems built around business needs. Razim Manzoor, MBA in Data Science & Analytics, Dubai.",
  keywords: [
    "Business Analyst Dubai",
    "Business Intelligence Analyst Dubai",
    "Power BI Specialist UAE",
    "Operations Coordinator Dubai",
    "Workflow Automation UAE",
    "Data Analyst Dubai",
    "Razim Manzoor",
  ],
  authors: [{ name: "Razim Manzoor", url: "https://www.razim.work" }],
  metadataBase: new URL("https://www.razim.work"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Razim Manzoor | Business Analysis, BI & Automation",
    description: "Business understanding, Power BI reporting, and workflow automation. Explore services, experience, and ways to work together.",
    url: "https://www.razim.work",
    siteName: "Razim Manzoor Portfolio",
    locale: "en_AE",
    type: "website",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Razim Manzoor | Portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Razim Manzoor | Business Analysis, BI & Automation",
    description: "Business understanding, Power BI reporting, and workflow automation. Explore services, experience, and ways to work together.",
    images: ["/opengraph-image"],
  },
};

import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { ThemeProvider } from "@/components/ThemeProvider";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const enableVercelTelemetry = process.env.VERCEL === "1";

  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`} suppressHydrationWarning>
      <body
        className="antialiased"
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
        >
          {children}
        </ThemeProvider>
        {enableVercelTelemetry && (
          <>
            <Analytics />
            <SpeedInsights />
          </>
        )}
      </body>
    </html>
  );
}
