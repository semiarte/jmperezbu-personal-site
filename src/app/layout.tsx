import type { Metadata } from "next";
import { Geist } from "next/font/google";
// @ts-ignore: CSS module type declarations are handled by Next.js
import "./globals.css";
import CursorGradient from "@/components/CursorGradient";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "José Miguel Pérez Buenaño - Frontend Developer & UX/UI Designer",
  description: "Frontend developer and UX/UI designer with 10+ years experience. Expert in React, Laravel, AI-assisted development, and web design.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={geistSans.className}
    >
      <body className="min-h-full flex flex-col selection:bg-teal-400 selection:text-teal-950">
        {/* <CursorGradient /> */}
        {children}
      </body>
    </html>
  );
}
