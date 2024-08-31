"use client";

import { Inter } from "next/font/google";
import "./globals.css";
import { Providers } from "./providers";
import { fonts } from "./fonts";
import { MainLayout } from "@/components/Layout";

const inter = Inter({ subsets: ["latin"] });

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="th" className={fonts.kanit.variable}>
      <body className={inter.className}>
        <Providers>
          <MainLayout activeTab="home">{children}</MainLayout>
        </Providers>
      </body>
    </html>
  );
}
