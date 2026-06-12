"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";

const navLinks = [
  { label: "Home",     href: "/" },
  { label: "About",    href: "/about" },
  { label: "Skills",   href: "/skills" },
  { label: "Projects", href: "/projects" },
  { label: "Contact",  href: "/contact" },
];

// Amber + off-white palette
const AMBER  = "#F59E0B";
const AMBER_DIM = "rgba(245,158,11,0.18)";

export default function Navbar() {
  const pathname  = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  // Avoid hydration mismatch
  useEffect(() => setMounted(true), []);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <>
      {/* ── Floating pill ── */}
      <div className="fixed top-5 left-0 right-0 z-50 flex justify-center pointer-events-none px-4">
        <motion.nav
          initial={{ opacity: 0, y: -20, scale: 0.95 }}
          animate={{ opacity: 1, y: 0,   scale: 1 }}
          transition={{ duration: 0.5, ease: [0.34, 1.56, 0.64, 1] }}
          className="pointer-events-auto flex items-center gap-1 px-3 py-2"
          style={{
            background: "rgba(12, 12, 14, 0.82)",
            backdropFilter: "blur(20px)",
            WebkitBackdropFilter: "blur(20px)",
            border: "1px solid rgba(255,255,255,0.09)",
            borderRadius: 9999,
            boxShadow:
              "0 4px 32px rgba(0,0,0,0.45), 0 0 0 1px rgba(245,158,11,0.06) inset",
          }}
        >
          {/* Logo */}
          <Link
            href="/"
            className="font-poppins font-black text-base tracking-tight mr-3 px-3 py-1.5 rounded-full transition-colors"
            style={{ color: "#FEFCE8" }}
          >
            Dev<span style={{ color: AMBER }}>.</span>
          </Link>

          {/* Divider */}
          <span
            className="hidden md:block h-4 w-px opacity-20 mr-1"
            style={{ background: "#FEFCE8" }}
          />

          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-0.5">
            {navLinks.map((link) => {
              const active = mounted && isActive(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className="relative px-4 py-1.5 rounded-full text-sm font-medium transition-colors duration-200"
                  style={{ color: active ? "#0c0c0e" : "rgba(254,252,232,0.6)" }}
                >
                  {/* Active pill bg */}
                  {active && (
                    <motion.span
                      layoutId="active-pill"
                      className="absolute inset-0 rounded-full"
                      style={{ background: AMBER }}
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                  <span className="relative z-10">{link.label}</span>
                </Link>
              );
            })}
          </div>

          {/* Divider */}
          <span
            className="hidden md:block h-4 w-px opacity-20 ml-1"
            style={{ background: "#FEFCE8" }}
          />

          {/* Hire Me CTA */}
          <Link
            href="/contact"
            className="hidden md:inline-flex items-center text-xs font-bold ml-2 px-4 py-1.5 rounded-full transition-all duration-200 tracking-wide"
            style={{
              background: AMBER_DIM,
              color: AMBER,
              border: `1px solid rgba(245,158,11,0.3)`,
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLElement).style.background = AMBER;
              (e.currentTarget as HTMLElement).style.color = "#0c0c0e";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLElement).style.background = AMBER_DIM;
              (e.currentTarget as HTMLElement).style.color = AMBER;
            }}
          >
            Hire Me
          </Link>

          {/* Mobile hamburger */}
          <button
            className="md:hidden flex flex-col justify-center items-center gap-[5px] w-9 h-9 rounded-full ml-1"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
            style={{ background: mobileOpen ? AMBER_DIM : "transparent" }}
          >
            <motion.span
              animate={mobileOpen ? { rotate: 45, y: 5 } : { rotate: 0, y: 0 }}
              className="block w-4 h-[1.5px] rounded-full"
              style={{ background: "#FEFCE8" }}
            />
            <motion.span
              animate={{ opacity: mobileOpen ? 0 : 1 }}
              className="block w-4 h-[1.5px] rounded-full"
              style={{ background: "#FEFCE8" }}
            />
            <motion.span
              animate={mobileOpen ? { rotate: -45, y: -5 } : { rotate: 0, y: 0 }}
              className="block w-4 h-[1.5px] rounded-full"
              style={{ background: "#FEFCE8" }}
            />
          </button>
        </motion.nav>
      </div>

      {/* ── Mobile overlay ── */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 flex flex-col items-center justify-center gap-3"
            style={{
              background: "rgba(10,10,12,0.96)",
              backdropFilter: "blur(24px)",
            }}
            onClick={() => setMobileOpen(false)}
          >
            {navLinks.map((link, i) => {
              const active = mounted && isActive(link.href);
              return (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ delay: i * 0.06 }}
                >
                  <Link
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="text-3xl font-poppins font-black transition-colors"
                    style={{ color: active ? AMBER : "rgba(254,252,232,0.7)" }}
                  >
                    {link.label}
                  </Link>
                </motion.div>
              );
            })}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: navLinks.length * 0.06 }}
            >
              <Link
                href="/contact"
                onClick={() => setMobileOpen(false)}
                className="mt-4 inline-flex px-8 py-3 rounded-full font-bold text-sm"
                style={{ background: AMBER, color: "#0c0c0e" }}
              >
                Hire Me
              </Link>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
