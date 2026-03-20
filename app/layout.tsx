import type { Metadata } from "next";
import "./globals.css";

const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://dr-roop-singh-yadav.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(baseUrl),
  title: "Dr. Roop Singh Yadav | Chief Scientific & Technical Officer",
  description: "Executive portfolio of Dr. Roop Singh Yadav, Ph.D., FRSC - Global Pharma & CDMO Leader with 24+ years, 10+ patents, and 85+ scientists led.",
  openGraph: {
    title: "Dr. Roop Singh Yadav | CSTO · Global Pharma & CDMO Leader",
    description: "Ph.D., FRSC · 24+ years in pharmaceutical R&D, APIs, excipients, and CDMO operations.",
    url: "https://dr-roop-singh-yadav.vercel.app",
    siteName: "Dr. Roop Singh Yadav",
    images: ["/images/og-image.jpg"],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Dr. Roop Singh Yadav | Chief Scientific & Technical Officer",
    description: "Global Pharma & CDMO Leader · 24+ years · 10+ Patents",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="antialiased text-white bg-navy min-w-0">
        {children}
      </body>
    </html>
  );
}
