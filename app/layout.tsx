import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Tejas Ajay Parse | Full-Stack Engineer",
  description:
    "Portfolio for Tejas Ajay Parse, a full-stack engineer building polished product experiences, scalable backend systems, and AI-powered workflows.",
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
