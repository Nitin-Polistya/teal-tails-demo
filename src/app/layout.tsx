import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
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
  title: "Teal Tails Styling LLC | Gentle Grooming & Pet Styling | Pinson, AL",
  description: "Gentle personalized pet grooming and creative styling studio in Pinson, AL. One-on-one care, calmer environment, stylish trims, and photo-ready transformations.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#171918] text-[#FBF7ED]">{children}</body>
    </html>
  );
}
