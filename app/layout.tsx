"use client";

import "./globals.css";
import { ThemeProvider } from "next-themes";
import Navbar from "@/components/Navbar";
import Mascot from "@/components/Mascot";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="zh-TW" suppressHydrationWarning>
      <head>
        <title>一家三口</title>
        <meta name="description" content="一家三口的溫馨生活部落格" />
      </head>
      <body className="wood-bg min-h-screen">
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <Navbar />
          <main className="pt-16">{children}</main>
          <Mascot />
        </ThemeProvider>
      </body>
    </html>
  );
}
