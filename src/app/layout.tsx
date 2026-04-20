import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ASL Affiliate Tracker",
  description: "Tracking infrastructure for telemedicine affiliate campaigns",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-full flex flex-col antialiased">{children}</body>
    </html>
  );
}
