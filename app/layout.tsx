import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Sanath Chinthamalla — Portfolio",
  description:
    "Portfolio of Sanath Chinthamalla, a full-stack developer building ERP and CRM systems: Fundsroom and FlowOps.",

  openGraph: {
    title: "Sanath Chinthamalla — Portfolio",
    description:
      "Portfolio of Sanath Chinthamalla, a full-stack developer building ERP and CRM systems: Fundsroom and FlowOps.",
    url: "https://sanath-dev.vercel.app",
    siteName: "Sanath Chinthamalla — Portfolio",
    type: "website",
  },

  twitter: {
    card: "summary",
    title: "Sanath Chinthamalla — Portfolio",
    description:
      "Portfolio of Sanath Chinthamalla, a full-stack developer building ERP and CRM systems: Fundsroom and FlowOps.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin=""
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;600;700&family=IBM+Plex+Sans:wght@400;500;600&family=IBM+Plex+Mono:wght@400;500&display=swap"
          rel="stylesheet"
        />
      </head>

      <body>{children}</body>
    </html>
  );
}