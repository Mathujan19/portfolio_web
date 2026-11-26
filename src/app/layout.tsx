import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Vimalarajah Mathujan | Software, Data & AI Systems Engineer",
  description:
    "BSc (Hons) Computing & Information Systems undergraduate engineering connected systems across Software Engineering, Data Pipelines, Business Intelligence & Analytics, and Applied AI.",
  keywords: [
    "Software Engineer",
    "Data Engineer",
    "Business Intelligence",
    "Data Analyst",
    "AI Engineer",
    "ML Engineer",
    "Power BI",
    "LangGraph",
    "RAG",
    "Full-Stack Developer",
    "Vimalarajah Mathujan",
    "Portfolio",
  ],
  authors: [{ name: "Vimalarajah Mathujan" }],
  openGraph: {
    title: "Vimalarajah Mathujan | Software, Data & AI Systems Engineer",
    description:
      "Full-lifecycle engineering from data ingestion and analytics to predictive ML and scalable software platforms.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&family=JetBrains+Mono:wght@300;400;500;600;700&family=Space+Grotesk:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="noise-overlay antialiased" suppressHydrationWarning>{children}</body>
    </html>
  );
}
