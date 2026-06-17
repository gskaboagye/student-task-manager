import type { Metadata } from "next";
import Link from "next/link";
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
  title: "Student Task Manager",
  description: "A task management application for students",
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
      <body className="min-h-full bg-gray-100">
        <nav className="bg-blue-700 text-white shadow-lg">
          <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
            <h1 className="font-bold text-xl">
              Student Task Manager
            </h1>

            <div className="flex gap-6">
              <Link
                href="/"
                className="hover:text-blue-200 transition"
              >
                Home
              </Link>

              <Link
                href="/about"
                className="hover:text-blue-200 transition"
              >
                About
              </Link>
            </div>
          </div>
        </nav>

        {children}
      </body>
    </html>
  );
}