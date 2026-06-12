"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";

const contactLinks = [
  {
    emoji: "💼",
    label: "LinkedIn",
    value: "linkedin.com/in/yourname",
    href: "https://linkedin.com/in/yourname",
    color: "#0A66C2",
    glow: "rgba(10,102,194,0.3)",
  },
  {
    emoji: "🐙",
    label: "GitHub",
    value: "github.com/yourusername",
    href: "https://github.com/yourusername",
    color: "#e2e8f0",
    glow: "rgba(226,232,240,0.15)",
  },
  {
    emoji: "🐦",
    label: "Twitter / X",
    value: "@yourusername",
    href: "https://twitter.com/yourusername",
    color: "#1DA1F2",
    glow: "rgba(29,161,242,0.3)",
  },
];

// Hanya 5 emoji dekoratif — elegan, tidak terlalu rame
const floatingEmojis = [
  { emoji: "✨", x: "5%",  y: "15%", size: 36, delay: 0,   speed: 4 },
  { emoji: "🚀", x: "90%", y: "10%", size: 40, delay: 1.2, speed: 3.5 },
  { emoji: "💡", x: "88%", y: "70%", size: 34, delay: 0.6, speed: 5 },
  { emoji: "🎯", x: "4%",  y: "72%", size: 38, delay: 1.8, speed: 4.5 },
  { emoji: "⚡", x: "50%", y: "4%",  size: 30, delay: 0.9, speed: 3.8 },
];

const fadeUp = (delay = 0) => ({
  hidden: { opacity: 0, y: 30 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay, ease: [0.25, 0.46, 0.45, 0.94] },
  },
});

export default function ContactSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, rootMargin: "-60px" });
  const [copied, setCopied] = useState(false);
  const [hovered, setHovered] = useState<number | null>(null);

  const copyEmail = () => {
    navigator.clipboard.writeText("youremail@gmail.com");
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <section
      id="contact"
      className="relative py-32 overflow-hidden"
      style={{
        background: "linear-gradient(160deg, #0d0d0d 0%, #111118 50%, #0d0d0d 100%)",
      }}
    >
      {/* Background grid */}
      <div
        className="absolute inset-0 opacity-[0.035]"
        style={{
          backgroundImage:
            "linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)",
          backgroundSize: "52px 52px",
        }}
      />

      {/* Glow blobs */}
      <div
        className="absolute top-1/3 left-1/4 w-96 h-96 rounded-full pointer-events-none"
        style={{
          background: "radial-gradient(circle, rgba(124,58,237,0.10) 0%, transparent 70%)",
          filter: "blur(60px)",
        }}
      />
      <div
        className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full pointer-events-none"
        style={{
          background: "radial-gradient(circle, rgba(236,72,153,0.07) 0%, transparent 70%)",
          filter: "blur(60px)",
        }}
      />

      {/* Floating emojis — sedikit & elegan */}
      {floatingEmojis.map((item, i) => (
        <motion.div
          key={i}
          className="absolute pointer-events-none select-none"
          style={{
            left: item.x,
            top: item.y,
            fontSize: item.size,
            opacity: 0.55,
            filter: "drop-shadow(0 2px 8px rgba(0,0,0,0.6))",
          }}
          animate={{
            y: [0, -16, 0],
            rotate: [0, 8, -8, 0],
            scale: [1, 1.08, 1],
          }}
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

      {/* Main content */}
      <div ref={ref} className="relative z-10 max-w-4xl mx-auto px-8 text-center">

        {/* Badge */}
        <motion.div
          variants={fadeUp(0)}
          initial="hidden"
          animate={inView ? "show" : "hidden"}
          className="inline-flex items-center gap-2 mb-8"
        >
          <span
            className="text-sm font-semibold tracking-widest uppercase px-5 py-2 rounded-full"
            style={{
              color: "#a855f7",
              border: "1px solid rgba(168,85,247,0.3)",
              background: "rgba(168,85,247,0.08)",
            }}
          >
            Get In Touch
          </span>
        </motion.div>

        {/* Heading */}
        <motion.h2
          variants={fadeUp(0.1)}
          initial="hidden"
          animate={inView ? "show" : "hidden"}
          className="font-poppins font-black text-white leading-tight mb-4"
          style={{ fontSize: "clamp(2.2rem, 5vw, 4rem)" }}
        >
          Mari{" "}
          <span
            style={{
              background: "linear-gradient(135deg, #a855f7, #ec4899)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            Berkolaborasi
          </span>
        </motion.h2>

        {/* Subtitle */}
        <motion.p
          variants={fadeUp(0.2)}
          initial="hidden"
          animate={inView ? "show" : "hidden"}
          className="text-gray-400 text-lg max-w-xl mx-auto leading-relaxed mb-14"
        >
          Saya terbuka untuk peluang baru, magang, freelance, atau sekadar
          diskusi seru. Jangan ragu menghubungi saya!
        </motion.p>

        {/* Email button */}
        <motion.div
          variants={fadeUp(0.3)}
          initial="hidden"
          animate={inView ? "show" : "hidden"}
          className="mb-12"
        >
          <motion.button
            onClick={copyEmail}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            className="relative inline-flex items-center gap-3 font-bold text-white rounded-2xl px-10 py-5 text-lg overflow-hidden"
            style={{
              background: "linear-gradient(135deg, #7c3aed, #a855f7, #ec4899)",
              boxShadow: "0 0 40px rgba(168,85,247,0.35), 0 8px 32px rgba(0,0,0,0.5)",
            }}
          >
            {/* Shimmer */}
            <motion.div
              className="absolute inset-0 pointer-events-none"
              style={{
                background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.12), transparent)",
              }}
              animate={{ x: ["-100%", "150%"] }}
              transition={{ duration: 2.5, repeat: Infinity, repeatDelay: 1.5, ease: "easeInOut" }}
            />
            <span className="text-2xl">{copied ? "✅" : "✉️"}</span>
            <span>
              {copied ? "Email tersalin!" : "youremail@gmail.com"}
            </span>
            {!copied && (
              <span className="text-sm font-normal opacity-60">— klik untuk salin</span>
            )}
          </motion.button>
        </motion.div>

        {/* Social links */}
        <motion.div
          variants={fadeUp(0.4)}
          initial="hidden"
          animate={inView ? "show" : "hidden"}
          className="flex flex-wrap justify-center gap-4"
        >
          {contactLinks.map((link, i) => (
            <motion.a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              onHoverStart={() => setHovered(i)}
              onHoverEnd={() => setHovered(null)}
              whileHover={{ y: -5, scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              transition={{ type: "spring", stiffness: 400, damping: 20 }}
              className="relative flex items-center gap-4 rounded-2xl px-7 py-4 overflow-hidden cursor-pointer"
              style={{
                background: "rgba(255,255,255,0.04)",
                border: `1px solid ${hovered === i ? link.color + "55" : "rgba(255,255,255,0.08)"}`,
                boxShadow:
                  hovered === i
                    ? `0 0 20px ${link.glow}, 0 8px 24px rgba(0,0,0,0.4)`
                    : "0 4px 16px rgba(0,0,0,0.3)",
                transition: "border-color 0.25s, box-shadow 0.25s",
              }}
            >
              <motion.span
                className="text-2xl"
                animate={hovered === i ? { rotate: [0, -15, 15, 0], scale: [1, 1.2, 1] } : {}}
                transition={{ duration: 0.4 }}
              >
                {link.emoji}
              </motion.span>
              <div className="text-left">
                <div className="text-gray-500 text-xs font-medium tracking-wider uppercase">
                  {link.label}
                </div>
                <div className="text-gray-200 text-sm font-semibold mt-0.5">
                  {link.value}
                </div>
              </div>
            </motion.a>
          ))}
        </motion.div>

        {/* Footer note */}
        <motion.p
          variants={fadeUp(0.5)}
          initial="hidden"
          animate={inView ? "show" : "hidden"}
          className="mt-14 text-gray-600 text-sm"
        >
          ⏰ Biasanya membalas dalam 24 jam · Timezone: WIB (UTC+7)
        </motion.p>
      </div>
    </section>
  );
}
