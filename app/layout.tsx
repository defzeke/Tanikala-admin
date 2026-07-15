import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Footer } from "@/components/common/footer";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "AgriAdmin — Regional Oversight Dashboard",
  description: "Predictive agricultural pest early-warning platform",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} h-full`}>
      <body className="min-h-full">
        <div className="flex min-h-screen">
          <main className="ml-[280px] flex flex-1 flex-col" style={{ minHeight: "100vh" }}>
            <div className="flex-1">{children}</div>
            <Footer />
          </main>
        </div>
      </body>
    </html>
  );
}
