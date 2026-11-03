import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Vimalarajah Mathujan | AI & ML Engineer",
  description:
    "AI & ML Engineer specializing in LLM fine-tuning, RAG pipelines, agentic systems, and full-stack development. Building intelligent systems that scale.",
  keywords: [
    "AI Engineer",
    "ML Engineer",
    "LLM",
    "RAG",
    "Fine-tuning",
    "Full-Stack Developer",
    "Portfolio",
  ],
  authors: [{ name: "Vimalarajah Mathujan" }],
  openGraph: {
    title: "Vimalarajah Mathujan | AI & ML Engineer",
    description:
      "Building intelligent systems — AI/ML, agentic systems, and full-stack engineering.",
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
