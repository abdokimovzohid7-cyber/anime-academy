import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Aozora Academy — Learn beyond the ordinary",
  description: "A fresh, anime-inspired academy for curious minds.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="uz">
      <body>{children}</body>
    </html>
  );
}
