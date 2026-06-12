"use client";
import Link from "next/link";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer
      className="py-8"
      style={{
        background: "#0d0d0d",
        borderTop: "1px solid rgba(255,255,255,0.06)",
      }}
    >
      <div className="max-w-6xl mx-auto px-8 flex flex-col md:flex-row items-center justify-between gap-4">
        <Link href="/" className="font-poppins font-bold text-base text-white">
          <span style={{ color: "#a855f7" }}>Dev</span>.
        </Link>

        <p className="text-gray-600 text-sm text-center">
          © {currentYear} Your Name · Dibangun dengan Next.js &amp; Tailwind CSS
        </p>

        <Link
          href="/"
          className="text-gray-600 text-sm hover:text-gray-300 transition-colors"
        >
          Ke atas ↑
        </Link>
      </div>
    </footer>
  );
}
