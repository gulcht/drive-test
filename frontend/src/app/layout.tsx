import type { Metadata } from "next";
import { Noto_Sans_Thai } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";

const notoTh = Noto_Sans_Thai({
  subsets: ["thai", "latin"],
  variable: "--font-noto-th",
});

export const metadata: Metadata = {
  title: "Drive Test System",
  description: "ระบบจัดการการทดสอบใบอนุญาตขับขี่",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="th"
      className={cn("h-full", "antialiased", notoTh.variable)}
    >
      <body className="min-h-full flex flex-col font-sans">{children}</body>
    </html>
  );
}
