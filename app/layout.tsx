import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Real Estate Website + CRM for UAE Agencies | Code By Afrar",
  description:
    "Real-estate websites for UAE agencies with a listings admin panel, CRM integration, and instant WhatsApp lead alerts. Delivered in 7 days at a fixed price.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
