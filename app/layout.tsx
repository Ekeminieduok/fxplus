import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "FX Plus",
  description: "Forex pair analysis with AI observations",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}