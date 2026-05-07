import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Allinodev | Solusi Website dan Sistem Digital Profesional",
  description: "Allinodev membantu bisnis, sekolah, travel, koperasi, dan perusahaan membangun sistem digital modern dengan desain premium dan performa tinggi.",
  openGraph: {
    title: "Allinodev | Solusi Website dan Sistem Digital Profesional",
    description: "Membangun sistem digital modern dengan desain premium dan performa tinggi.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      className={`dark ${outfit.variable} antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-screen bg-background font-sans text-foreground overflow-x-hidden selection:bg-primary/30">
        {children}
      </body>
    </html>
  );
}
