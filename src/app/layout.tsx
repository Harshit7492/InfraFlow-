'use client';
import { Geist, Geist_Mono } from "next/font/google";
import "../styles/globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import Footer from "@/components/dashboard/user/main/Footer";
import { JsonLd } from "@/utils/seo";
import SmoothScroll from "@/components/dashboard/user/common/SmoothScroll";
import Header from "@/components/dashboard/user/main/Header";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
<JsonLd />
      <SmoothScroll />
      <div className="mb-14">
      <Header />

      </div>
          {children}
                          <Footer />

        </ThemeProvider>
      </body>
    </html>
  );
}
