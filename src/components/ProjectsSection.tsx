"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const projects = [
  {
    id: 1,
    title: "E-Commerce Platform",
    description:
      "Platform belanja online full-stack dengan fitur cart, payment gateway, dan dashboard admin yang modern dan responsif.",
    tags: ["Next.js", "Go", "PostgreSQL", "Docker"],
    github: "https://github.com/yourusername/ecommerce",
    demo: "https://ecommerce-demo.vercel.app",
    featured: true,
  },
  {
    id: 2,
    title: "Task Management App",
    description:
      "Aplikasi manajemen tugas dengan real-time collaboration, drag-and-drop boards, dan notifikasi instan.",
    tags: ["React", "TypeScript", "Node.js", "WebSocket"],
    github: "https://github.com/yourusername/taskmanager",
    demo: "https://tasks-demo.vercel.app",
    featured: true,
  },
  {
    id: 3,
    title: "Weather Dashboard",
    description:
      "Dashboard cuaca interaktif dengan visualisasi data, forecast 7 hari, dan lokasi GPS otomatis.",
    tags: ["Next.js", "Tailwind", "REST API"],
    github: "https://github.com/yourusername/weather",
    demo: "https://weather-demo.vercel.app",
    featured: false,
  },
  {
    id: 4,
    title: "Blog Platform",
    description:
      "Platform blogging dengan CMS headless, markdown support, SEO optimal, dan performa tinggi.",
    tags: ["Next.js", "TypeScript", "PostgreSQL"],
    github: "https://github.com/yourusername/blog",
    demo: "https://blog-demo.vercel.app",
    featured: false,
  },
];

export default function ProjectsSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, rootMargin: "-80px" });

  return (
    <section
      id="projects"
      className="py-32"
      style={{ background: "linear-gradient(180deg, #111118 0%, #0d0d0d 100%)" }}
    >
      <div ref={ref} className="max-w-6xl mx-auto px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.55 }}
          className="mb-16"
        >
          <div className="section-tag mb-4">Portfolio</div>
          <div className="flex items-end justify-between flex-wrap gap-4">
            <h2
              className="font-poppins font-black text-white"
              style={{ fontSize: "clamp(1.8rem, 3.5vw, 3rem)" }}
            >
              Proyek Pilihan
            </h2>
            <a
              href="https://github.com/yourusername"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-500 text-sm hover:text-purple-400 transition-colors"
            >
              Lihat Semua di GitHub →
            </a>
          </div>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-5">
          {projects.map((project, i) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.55, delay: 0.1 + i * 0.1 }}
              whileHover={{
                y: -6,
                transition: { duration: 0.2 },
              }}
              className="group rounded-xl p-7 cursor-default"
              style={{
                background: "rgba(255,255,255,0.04)",
                border: "1px solid rgba(255,255,255,0.07)",
                boxShadow: "0 4px 24px rgba(0,0,0,0.3)",
              }}
            >
              <div className="flex items-start justify-between mb-3">
                <h3 className="font-poppins font-semibold text-white text-lg">
                  {project.title}
                </h3>
                {project.featured && (
                  <span
                    className="text-xs px-2.5 py-1 rounded-md"
                    style={{
                      color: "#a855f7",
                      border: "1px solid rgba(168,85,247,0.25)",
                      background: "rgba(168,85,247,0.08)",
                    }}
                  >
                    Featured
                  </span>
                )}
              </div>

              <p className="text-gray-500 text-sm leading-relaxed mb-5">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-2 mb-6">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-xs text-gray-500 px-2.5 py-1 rounded-md"
                    style={{
                      background: "rgba(255,255,255,0.05)",
                      border: "1px solid rgba(255,255,255,0.08)",
                    }}
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="flex gap-3">
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 flex items-center justify-center gap-2 text-gray-500 text-xs py-2.5 rounded-md transition-colors hover:text-gray-200"
                  style={{ border: "1px solid rgba(255,255,255,0.1)" }}
                >
                  <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
                  </svg>
                  GitHub
                </a>
                <a
                  href={project.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 flex items-center justify-center gap-2 text-purple-400 text-xs py-2.5 rounded-md transition-colors hover:text-purple-300"
                  style={{
                    background: "rgba(168,85,247,0.08)",
                    border: "1px solid rgba(168,85,247,0.2)",
                  }}
                >
                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                  </svg>
                  Live Demo
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
