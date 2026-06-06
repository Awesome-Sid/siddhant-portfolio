import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";
import { Navigation } from "@/components/blocks/Navigation";
import { Footer } from "@/components/blocks/Footer";
import { PageTransition } from "@/components/blocks/PageTransition";
import { ScrollProgressBar } from "@/components/blocks/ScrollProgressBar";
import { CursorFollower } from "@/components/blocks/CursorFollower";
import { Toaster } from "@/components/ui/sonner";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "Siddhant Jhaveri — Senior SDET",
  description: "Senior SDET Portfolio",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${poppins.variable} h-full dark`}
      style={{ colorScheme: "dark" }}
    >
      <head>
        <link href="https://api.fontshare.com/v2/css?f[]=satoshi@700,900&display=swap" rel="stylesheet" />
      </head>
      <body className="min-h-screen bg-background text-foreground font-sans antialiased">
        <ScrollProgressBar />
        <CursorFollower />

        <div className="relative min-h-screen">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Navigation />
            <main className="min-w-0 pt-6">
              <PageTransition>{children}</PageTransition>
            </main>
          </div>
          <Footer />
        </div>
        <Toaster />
      </body>
    </html>
  );
}
