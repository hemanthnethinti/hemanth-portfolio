import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Netinti Hemanth - Software Engineer",
  description:
    "Full-stack engineer exploring backend systems, product engineering, and interactive applications. Backend-focused with modern frontend execution.",
  keywords: [
    "software engineer",
    "backend",
    "frontend",
    "Node.js",
    "React",
    "Next.js",
    "portfolio",
  ],
  authors: [{ name: "Netinti Hemanth" }],
  viewport: "width=device-width, initial-scale=1",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://hemanth-portfolio.vercel.app",
    title: "Netinti Hemanth - Software Engineer",
    description:
      "Full-stack engineer exploring backend systems and product engineering",
    siteName: "Netinti Hemanth Portfolio",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="icon" href="/favicon.ico" />
      </head>
      <body>{children}</body>
    </html>
  );
}
