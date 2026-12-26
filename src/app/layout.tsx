import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ZINO & ZORKERN — Europe",
  description: "European platform for ZINO and ZORKERN.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="bg-slate-950 text-slate-100 antialiased">
        {children}
      </body>
    </html>
  );
}
