import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = { title: "Smart Hive Companion", description: "A connected digital workspace for smallholder beekeepers." };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
