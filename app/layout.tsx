import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Navbar } from "./Components/navbar";
import Footer from "./Components/footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Ambassador International | Packaging & Container Solutions",
  description:
    "Ambassador International provides high-quality packaging, container solutions, and seamless import/export services across Saudi Arabia and the region.",
  keywords: [
    "Packaging",
    "Container Solutions",
    "Saudi Arabia",
    "Import Export",
    "Distribution",
    "Industrial Solutions",
  ],
  authors: [
    {
      name: "Ambassador International",
      url: "https://ambas-intl.com",
    },
  ],
  openGraph: {
    title: "Ambassador International | Packaging & Container Solutions",
    description:
      "Providing high-quality packaging and container solutions with efficient supply and distribution across Saudi Arabia and the region.",
    url: "https://ambas-intl.com",
    siteName: "Ambassador International",
    images: [
      {
        url: "/amblogo.png",
        width: 800,
        height: 600,
        alt: "Ambassador International Logo",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Ambassador International | Packaging & Container Solutions",
    description:
      "High-quality packaging and container solutions with efficient supply and distribution across Saudi Arabia and the region.",
    images: ["/amblogo.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="light">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
