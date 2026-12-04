import type { Metadata } from "next";
import type { ReactNode } from "react";

const title = "Lotki — Many AIs. One you. | Lotolipi";
const description = "Collect, connect, continue and measure your AI-assisted work with Lotki.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/lotki" },
  openGraph: { title, description, url: "/lotki", type: "website", siteName: "Lotolipi" },
  twitter: { card: "summary_large_image", title, description },
};

export default function LotkiLayout({ children }: { children: ReactNode }) {
  return children;
}
