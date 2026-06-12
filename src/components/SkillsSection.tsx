"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const skillCategories = [
  {
    title: "Frontend",
    icon: "🎨",
    skills: [
      { name: "Next.js", level: 90 },
      { name: "React", level: 90 },
      { name: "TypeScript", level: 85 },
      { name: "Tailwind CSS", level: 92 },
      { name: "Framer Motion", level: 75 },
    ],
  },
  {
    title: "Backend",
    icon: "⚙️",
    skills: [
      { name: "Go / Golang", level: 80 },
      { name: "Node.js", level: 85 },
      { name: "PostgreSQL", level: 78 },
      { name: "REST API", level: 88 },
    ],
  },
  {
    title: "Tools & DevOps",
    icon: "🛠️",
    skills: [
      { name: "Docker", level: 75 },
      { name: "Git & GitHub", level: 92 },
      { name: "Linux", level: 70 },
      { name: "CI/CD", level: 65 },
    ],
  },
];

const allBadges = [
  "Next.js", "React", "TypeScript", "Go", "Docker",
  "Git", "Tailwind", "Node.js", "PostgreSQL", "Linux", "REST API",
];

export default function SkillsSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, rootMargin: "-80px" });

  return (
    <section
      id="skills"
      className="py-32"
      style={{ background: "#0d0d0d" }}
    >
      <div ref={ref} className="max-w-6xl mx-auto px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.55 }}
          className="mb-16"
        >
          <div className="section-tag mb-4">Tech Stack</div>
          <h2
            className="font-poppins font-black text-white"
            style={{ fontSize: "clamp(1.8rem, 3.5vw, 3rem)" }}
          >
            Teknologi yang Saya Gunakan
          </h2>
          <p className="text-gray-500 mt-3 max-w-lg text-sm">
            Stack yang saya pakai sehari-hari untuk membangun produk digital berkualitas.
          </p>
        </motion.div>

        {/* Badges */}
        <div className="flex flex-wrap gap-2 mb-16">
          {allBadges.map((badge, i) => (
            <motion.span
              key={badge}
              initial={{ opacity: 0, y: 10 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: 0.05 + i * 0.05 }}
              className="px-4 py-2 rounded-md text-gray-400 text-sm cursor-default transition-colors hover:text-purple-400"
              style={{
                border: "1px solid rgba(255,255,255,0.08)",
                background: "rgba(255,255,255,0.03)",
              }}
            >
              {badge}
            </motion.span>
          ))}
        </div>

        {/* Skill cards */}
        <div className="grid md:grid-cols-3 gap-5">
          {skillCategories.map((cat, catIdx) => (
            <motion.div
              key={cat.title}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.55, delay: 0.2 + catIdx * 0.1 }}
              className="rounded-xl p-6"
              style={{
                background: "rgba(255,255,255,0.04)",
                border: "1px solid rgba(255,255,255,0.07)",
              }}
            >
              <div className="flex items-center gap-3 mb-6">
                <span className="text-xl">{cat.icon}</span>
                <h3 className="font-poppins font-semibold text-white text-sm">
                  {cat.title}
                </h3>
              </div>

              <div className="space-y-4">
                {cat.skills.map((skill, skillIdx) => (
                  <div key={skill.name}>
                    <div className="flex justify-between items-center mb-1.5">
                      <span className="text-gray-400 text-sm">{skill.name}</span>
                      <span className="text-gray-600 text-xs">{skill.level}%</span>
                    </div>
                    <div
                      className="h-1 rounded-full overflow-hidden"
                      style={{ background: "rgba(255,255,255,0.07)" }}
                    >
                      <motion.div
                        initial={{ width: 0 }}
                        animate={inView ? { width: `${skill.level}%` } : {}}
                        transition={{
                          duration: 0.9,
                          delay: 0.3 + catIdx * 0.1 + skillIdx * 0.06,
                          ease: "easeOut",
                        }}
                        className="h-full rounded-full"
                        style={{
                          background: "linear-gradient(90deg, #7c3aed, #a855f7)",
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
