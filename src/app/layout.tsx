import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
});

export const metadata: Metadata = {
  title: "Armory AI — Premium AI Automation Platform",
  description:
    "Build, scale, and govern intelligent workflows with AI-powered automation for modern teams.",
  metadataBase: new URL("https://example.com"),
  openGraph: {
    title: "Armory AI — Premium AI Automation Platform",
    description:
      "Build, scale, and govern intelligent workflows with AI-powered automation for modern teams.",
    type: "website",
    url: "https://example.com",
  },
  icons: {
    icon: ["/favicon.ico"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${inter.variable} ${mono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}