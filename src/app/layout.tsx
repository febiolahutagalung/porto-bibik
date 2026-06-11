import type { Metadata } from "next";
import { Poppins, Inter } from "next/font/google";
import "./globals.css";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  variable: "--font-poppins",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Your Name — Full Stack Developer",
  description:
    "Portfolio pribadi seorang Full Stack Developer yang passionate dalam membangun produk digital yang berdampak. Tersedia untuk kerja atau magang.",
  keywords: ["developer", "portfolio", "Next.js", "React", "Go", "Full Stack"],
  openGraph: {
    title: "Your Name — Full Stack Developer",
    description: "Portfolio pribadi seorang Full Stack Developer",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className="scroll-smooth">
      <body
        className={`${poppins.variable} ${inter.variable} font-sans antialiased noise`}
      >
        {children}
      </body>
    </html>
  );
}
