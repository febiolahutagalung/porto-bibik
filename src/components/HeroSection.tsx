"use client";
import Link from "next/link";

import { motion, useMotionValue, useSpring } from "framer-motion";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";

const roles = ["Full Stack Developer", "Problem Solver", "Open Source Contributor"];

function useTypewriter(words: string[], speed = 70, pause = 1800) {
  const [display, setDisplay] = useState("");
  const [wordIdx, setWordIdx] = useState(0);
  const [charIdx, setCharIdx] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = words[wordIdx];
    let timeout: ReturnType<typeof setTimeout>;
    if (!deleting && charIdx < current.length) {
      timeout = setTimeout(() => setCharIdx((c) => c + 1), speed);
    } else if (!deleting && charIdx === current.length) {
      timeout = setTimeout(() => setDeleting(true), pause);
    } else if (deleting && charIdx > 0) {
      timeout = setTimeout(() => setCharIdx((c) => c - 1), speed / 2);
    } else if (deleting && charIdx === 0) {
      setDeleting(false);
      setWordIdx((i) => (i + 1) % words.length);
    }
    return () => clearTimeout(timeout);
  }, [charIdx, deleting, wordIdx, words, speed, pause]);

  useEffect(() => {
    setDisplay(words[wordIdx].slice(0, charIdx));
  }, [charIdx, wordIdx, words]);

  return display;
}

const fadeUp = (delay = 0) => ({
  hidden: { opacity: 0, y: 24 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay, ease: [0.25, 0.46, 0.45, 0.94] },
  },
});

// Floating emojis — posisi di pinggir, tidak ganggu konten
const floatingEmojis = [
  { emoji: "💻", x: "3%",   y: "18%", size: 38, delay: 0,    speed: 4.5,
    anim: { y: [0, -18, 0], rotate: [0, 8, -8, 0], scale: [1, 1.08, 1] } },
  { emoji: "🚀", x: "94%",  y: "14%", size: 42, delay: 1.1,  speed: 3.8,
    anim: { y: [0, -22, -5, -18, 0], rotate: [0, 15, -10, 0] } },
  { emoji: "⚡", x: "5%",   y: "70%", size: 34, delay: 0.7,  speed: 3.2,
    anim: { scale: [1, 1.35, 0.85, 1.2, 1], opacity: [0.5, 0.9, 0.5, 0.85, 0.5], rotate: [0, 20, -20, 0] } },
  { emoji: "🎨", x: "91%",  y: "65%", size: 38, delay: 1.8,  speed: 5,
    anim: { y: [0, -12, 0, -16, 0], x: [0, 5, 0, -5, 0], rotate: [0, 10, 0, -10, 0] } },
  { emoji: "✨", x: "48%",  y: "5%",  size: 30, delay: 0.4,  speed: 4,
    anim: { scale: [1, 1.4, 0.8, 1.3, 1], opacity: [0.5, 1, 0.4, 0.9, 0.5], rotate: [0, 30, -20, 15, 0] } },
  { emoji: "🛠️", x: "88%",  y: "40%", size: 34, delay: 2.2,  speed: 4.2,
    anim: { rotate: [0, -20, 20, -15, 15, 0], y: [0, -8, -8, -8, -8, 0] } },
];

export default function HeroSection() {
  const heroRef = useRef<HTMLElement>(null);
  const role = useTypewriter(roles);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const blobX = useSpring(mouseX, { stiffness: 60, damping: 20 });
  const blobY = useSpring(mouseY, { stiffness: 60, damping: 20 });

  useEffect(() => {
    const handleMove = (e: MouseEvent) => {
      const hero = heroRef.current;
      if (!hero) return;
      const rect = hero.getBoundingClientRect();
      mouseX.set(e.clientX - rect.left - 200);
      mouseY.set(e.clientY - rect.top - 200);
    };
    const hero = heroRef.current;
    hero?.addEventListener("mousemove", handleMove);
    return () => hero?.removeEventListener("mousemove", handleMove);
  }, [mouseX, mouseY]);

  return (
    <section
      id="home"
      ref={heroRef}
      className="relative min-h-screen flex items-center pt-28 pb-20 overflow-hidden"
      style={{ background: "linear-gradient(160deg, #0d0d0d 0%, #111118 60%, #0d0d0d 100%)" }}
    >
      {/* Grid bg */}
      <div
        className="absolute inset-0 opacity-[0.035]"
        style={{
          backgroundImage:
            "linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)",
          backgroundSize: "52px 52px",
        }}
      />

      {/* Mouse blob */}
      <motion.div
        style={{ x: blobX, y: blobY }}
        className="pointer-events-none absolute top-0 left-0 w-[400px] h-[400px] rounded-full"
        aria-hidden
      >
        <div className="w-full h-full rounded-full" style={{ background: "radial-gradient(circle, rgba(124,58,237,0.15) 0%, transparent 70%)", filter: "blur(60px)" }} />
      </motion.div>

      {/* Accent glow right */}
      <div
        className="absolute top-1/3 right-0 w-72 h-72 pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(236,72,153,0.08) 0%, transparent 70%)", filter: "blur(50px)" }}
      />

      {/* Floating emojis */}
      {floatingEmojis.map((item, i) => (
        <motion.div
          key={i}
          className="absolute pointer-events-none select-none"
          style={{
            left: item.x,
            top: item.y,
            fontSize: item.size,
            opacity: 0.5,
            filter: "drop-shadow(0 2px 10px rgba(0,0,0,0.7))",
            fontFamily: '"Apple Color Emoji", "Noto Color Emoji", sans-serif',
          }}
          animate={item.anim}
          transition={{
            duration: item.speed,
            delay: item.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          {item.emoji}
        </motion.div>
      ))}

      <div className="max-w-6xl mx-auto px-8 grid md:grid-cols-2 gap-20 items-center w-full relative z-10">
        {/* Text */}
        <div>
          <motion.div
            variants={fadeUp(0.1)}
            initial="hidden"
            animate="show"
            className="section-tag mb-8 w-fit"
          >
            <span className="w-1.5 h-1.5 bg-green-400 rounded-full" />
            Available for Work &amp; Internship
          </motion.div>

          <motion.h1
            variants={fadeUp(0.2)}
            initial="hidden"
            animate="show"
            className="font-poppins font-black text-white leading-[1.08] mb-4"
            style={{ fontSize: "clamp(2.4rem, 5vw, 4.5rem)" }}
          >
            Hi, I&apos;m{" "}
            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              style={{
                background: "linear-gradient(135deg, #a855f7, #ec4899)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              Your Name
            </motion.span>
          </motion.h1>

          <motion.p
            variants={fadeUp(0.35)}
            initial="hidden"
            animate="show"
            className="text-purple-400 text-lg font-medium mb-3 font-inter h-7"
          >
            {role}
            <span className="animate-pulse ml-0.5 text-purple-400">|</span>
          </motion.p>

          <motion.p
            variants={fadeUp(0.45)}
            initial="hidden"
            animate="show"
            className="text-gray-400 text-base leading-relaxed mb-10 max-w-md font-inter"
          >
            Saya membangun produk digital yang elegan dan berdampak — dari
            backend yang kuat hingga frontend yang memukau. Siap untuk
            kolaborasi &amp; magang.
          </motion.p>

          <motion.div
            variants={fadeUp(0.55)}
            initial="hidden"
            animate="show"
            className="flex flex-wrap gap-4"
          >
            <Link
              href="/projects"
              className="text-white text-sm font-medium px-7 py-3 rounded-md transition-all duration-200"
              style={{ background: "linear-gradient(135deg, #7c3aed, #a855f7)" }}
            >
              Lihat Proyek
            </Link>
            <Link
              href="/contact"
              className="text-gray-300 text-sm font-medium px-7 py-3 rounded-md transition-all duration-200 hover:text-white"
              style={{ border: "1px solid rgba(255,255,255,0.12)" }}
            >
              Hubungi Saya
            </Link>
          </motion.div>

          <motion.div
            variants={fadeUp(0.65)}
            initial="hidden"
            animate="show"
            className="flex gap-10 mt-14 pt-10"
            style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}
          >
            {[
              { num: "10+", label: "Proyek Selesai" },
              { num: "3+", label: "Tahun Coding" },
              { num: "5+", label: "Tech Stack" },
            ].map((s) => (
              <div key={s.label}>
                <div className="font-poppins font-black text-2xl text-purple-400">
                  {s.num}
                </div>
                <div className="text-gray-500 text-xs mt-0.5">{s.label}</div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Photo */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.65, delay: 0.3, ease: "easeOut" }}
          className="flex justify-center"
        >
          <div
            className="relative w-72 h-72 md:w-80 md:h-80 rounded-2xl overflow-hidden shadow-2xl"
            style={{ border: "1px solid rgba(168,85,247,0.25)", boxShadow: "0 0 60px rgba(124,58,237,0.15)" }}
          >
            <Image
              src="/profile.png"
              alt="Profile Photo"
              fill
              className="object-cover"
              priority
            />
          </div>
        </motion.div>
      </div>

      {/* Scroll hint */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5"
      >
        <span className="text-gray-600 text-xs tracking-widest">scroll</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="w-px h-6"
          style={{ background: "linear-gradient(to bottom, rgba(168,85,247,0.5), transparent)" }}
        />
      </motion.div>
    </section>
  );
}
