import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "Sharemitra | Secure Verification Platform",
  description:
    "Secure and transparent verification platform using authorized integrations.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en">
      <body className="bg-white text-slate-950 antialiased">{children}</body>
    </html>
  );
}