import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "FindIt — Lost things find their way home",
  description: "A kinder, smarter way to reunite people with the things they lose.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
