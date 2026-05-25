import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Providers from "@/components/Providers";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "EAAC LMS — Excellence Academic & Admission Coaching",
    template: "%s | EAAC LMS",
  },
  description:
    "বাংলাদেশের শিক্ষার্থীদের জন্য সেরা অনলাইন লার্নিং প্ল্যাটফর্ম। HSC, Admission ও Competitive Exam প্রস্তুতি।",
  keywords: ["EAAC", "LMS", "HSC", "Admission", "BCS", "Online Learning", "Bangladesh"],
  authors: [{ name: "EAAC" }],
  openGraph: {
    title: "EAAC LMS — Excellence Academic & Admission Coaching",
    description: "HSC, Admission ও Competitive Exam-এর জন্য সম্পূর্ণ প্রস্তুতি প্ল্যাটফর্ম।",
    locale: "bn_BD",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="bn"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}