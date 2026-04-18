import type { Metadata } from "next";
import { Host_Grotesk } from "next/font/google";
import "./globals.css";
import GrainOverlay from "@/components/GrainOverlay";

const hostGrotesk = Host_Grotesk({
  variable: "--font-host-grotesk",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
});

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
    <html lang="en" className={hostGrotesk.variable} suppressHydrationWarning>
      <body className="min-h-full antialiased bg-background text-foreground" suppressHydrationWarning>
        <GrainOverlay />
        {children}
      </body>
    </html>
  );
}
