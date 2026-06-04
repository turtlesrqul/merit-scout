import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Merit Scout",
  description: "Scout talent through proof of ability."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
