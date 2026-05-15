import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "STAR BIRYANI | Hyderabadi Heart, Andhra Soul",
  description: "A craft kitchen serving three biryanis. Nothing more. Crafted with fire and patience.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
