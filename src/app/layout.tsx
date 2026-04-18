import type { Metadata } from "next";
import "./globals.css";
import GrainOverlay from "@/components/GrainOverlay";

export const metadata: Metadata = {
  metadataBase: new URL("https://profit-realestate.vercel.app"),
  title: "Profit - Investment and Finance Template",
  description:
    "Invest in cutting-edge, premium real estate developments that combine modern design with lasting value.",
  icons: { icon: "/seo/favicon.png" },
  openGraph: {
    title: "Profit - Investment and Finance Template",
    description:
      "Invest in cutting-edge, premium real estate developments that combine modern design with lasting value.",
    images: ["/seo/og-image.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="relative min-h-full antialiased bg-background text-foreground" suppressHydrationWarning>
        <GrainOverlay />
        {children}
      </body>
    </html>
  );
}
