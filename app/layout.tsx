import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { SidebarProvider } from "@/components/common/sidebar-context";
import { AppShell } from "@/components/common/app-shell";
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
        <SidebarProvider>
          <div className="flex min-h-screen">
            <AppShell>
              {children}
              <Footer />
            </AppShell>
          </div>
        </SidebarProvider>
      </body>
    </html>
  );
}
