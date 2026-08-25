import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ResolveDesk | Customer support, resolved",
  description: "A multi-tenant customer-support desk with AI-assisted triage."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
