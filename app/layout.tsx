import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Saltstayz — Autograph Golf Course Road",
  description: "Book direct at Saltstayz Autograph, Golf Course Road, Gurgaon. Best price guarantee, complimentary breakfast, free cancellation.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.cdnfonts.com" />
        <link href="https://fonts.cdnfonts.com/css/lemonmilk" rel="stylesheet" />
      </head>
      <body>{children}</body>
    </html>
  );
}
