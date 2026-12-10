import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Providers from "./providers";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const description =
  "Rocket is a fast, browser-based API client for sending HTTP requests, inspecting responses and organizing requests into collections.";

export const metadata: Metadata = {
  title: {
    default: "Rocket - API Client",
    template: "%s | Rocket",
  },
  description,
  applicationName: "Rocket",
  keywords: ["API client", "HTTP", "REST", "Postman alternative", "Next.js"],
  openGraph: {
    title: "Rocket - API Client",
    description,
    type: "website",
    siteName: "Rocket",
  },
  twitter: {
    card: "summary",
    title: "Rocket - API Client",
    description,
  },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
