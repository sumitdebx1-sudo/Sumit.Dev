import type { Metadata } from "next";
import { Inter, Outfit, Geist_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});

const outfit = Outfit({
  variable: "--font-display",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Sumit Deb | Digital Entrepreneur, Web Developer & Product Builder",
  description:
    "Portfolio of Sumit Deb — digital entrepreneur, web developer, and marketer from Agartala, Tripura. Explore Digitoolzbox, Digi Up-Lift, web development, AI automation, and SEO expertise.",
  keywords: [
    "Sumit Deb",
    "Digital Entrepreneur",
    "Web Developer",
    "Product Builder",
    "Agartala",
    "Tripura",
    "Digi Up-Lift",
    "Digitoolzbox",
    "AI Automation",
    "SEO Specialist",
    "Next.js Developer",
    "sumitdebx1-sudo",
  ],
  authors: [{ name: "Sumit Deb", url: "https://github.com/sumitdebx1-sudo" }],
  creator: "Sumit Deb",
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
    ],
    shortcut: "/favicon.svg",
  },
  openGraph: {
    title: "Sumit Deb | Digital Entrepreneur, Web Developer & Product Builder",
    description:
      "I build websites, digital products, automation systems, and online experiences that help businesses grow.",
    url: "https://digitoolzbox.com",
    siteName: "Sumit Deb Portfolio",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Sumit Deb | Digital Entrepreneur, Web Developer & Product Builder",
    description:
      "I build websites, digital products, automation systems, and online experiences that help businesses grow.",
    creator: "@sumitdebx1",
  },
  metadataBase: new URL("https://digitoolzbox.com"),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${outfit.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-[#050816] text-white font-sans overflow-x-hidden custom-cursor-enabled">
        {children}
      </body>
    </html>
  );
}
