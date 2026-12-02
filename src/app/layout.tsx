import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const body = Geist({
  subsets: ["latin"],
  variable: "--font-geist-body",
});

const data = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-data",
});

export const metadata: Metadata = {
  title: "London Index (preview)",
  description:
    "What London is talking about, and what the data says. Preview build with placeholder figures.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-GB">
      <body className={`${body.variable} ${data.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
