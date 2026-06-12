"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const timeline = [
  { year: "2021", event: "Mulai belajar coding secara otodidak" },
  { year: "2022", event: "Membangun proyek pertama dengan React" },
  { year: "2023", event: "Belajar backend dengan Go & Docker" },
  { year: "2024", event: "Aktif berkontribusi di proyek open-source" },
];

const fadeUp = (delay = 0) => ({
  hidden: { opacity: 0, y: 20 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, delay, ease: [0.25, 0.46, 0.45, 0.94] },
  },
});

export default function AboutSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, rootMargin: "-80px" });

  return (
    <section
      id="about"
      className="py-32"
      style={{ background: "linear-gradient(180deg, #111118 0%, #0d0d0d 100%)" }}
    >
      <div ref={ref} className="max-w-6xl mx-auto px-8">
        <motion.div
          variants={fadeUp(0)}
          initial="hidden"
          animate={inView ? "show" : "hidden"}
          className="mb-16"
        >
          <div className="section-tag mb-4">About Me</div>
          <h2
            className="font-poppins font-black text-white leading-tight"
            style={{ fontSize: "clamp(1.8rem, 3.5vw, 3rem)" }}
          >
            Sedikit tentang{" "}
            <span style={{ color: "#a855f7" }}>diri saya</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-20 items-start">
          {/* Left */}
          <motion.div
            variants={fadeUp(0.1)}
            initial="hidden"
            animate={inView ? "show" : "hidden"}
          >
            <div className="space-y-5 text-gray-400 leading-relaxed text-base font-inter mb-8">
              <p>
                Halo! Saya{" "}
                <span className="text-white font-medium">Your Name</span>,
                seorang{" "}
                <span className="text-white font-medium">Full Stack Developer</span>{" "}
                yang passionate dalam menciptakan solusi digital yang tidak
                hanya berfungsi, tapi juga memukau.
              </p>
              <p>
                Saya memiliki ketertarikan mendalam pada web development, sistem
                terdistribusi, dan pengalaman pengguna yang intuitif. Setiap
                baris kode yang saya tulis adalah upaya untuk membuat internet
                menjadi tempat yang lebih baik.
              </p>
              <p>
                Ketika tidak coding, saya suka membaca tentang arsitektur
                sistem, berkontribusi pada komunitas developer, dan terus
                belajar teknologi baru.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3 mb-8">
              {[
                { icon: "📍", label: "Lokasi", value: "Jakarta, Indonesia" },
                { icon: "🎓", label: "Pendidikan", value: "Teknik Informatika" },
                { icon: "💼", label: "Status", value: "Open to Work" },
                { icon: "🌐", label: "Bahasa", value: "ID & EN" },
              ].map((item, i) => (
                <motion.div
                  key={item.label}
                  variants={fadeUp(0.15 + i * 0.07)}
                  initial="hidden"
                  animate={inView ? "show" : "hidden"}
                  className="rounded-xl p-4"
                  style={{
                    background: "rgba(255,255,255,0.04)",
                    border: "1px solid rgba(255,255,255,0.07)",
                  }}
                >
                  <span className="text-lg">{item.icon}</span>
                  <div className="text-gray-500 text-xs mt-2">{item.label}</div>
                  <div className="text-gray-200 text-sm font-medium mt-0.5">
                    {item.value}
                  </div>
                </motion.div>
              ))}
            </div>

            <motion.a
              variants={fadeUp(0.45)}
              initial="hidden"
              animate={inView ? "show" : "hidden"}
              href="/cv.pdf"
              className="inline-flex items-center gap-2 text-gray-400 text-sm px-5 py-2.5 rounded-md transition-colors hover:text-purple-400"
              style={{ border: "1px solid rgba(255,255,255,0.1)" }}
            >
              <span>📄</span> Download CV
            </motion.a>
          </motion.div>

          {/* Right: Timeline */}
          <motion.div
            variants={fadeUp(0.15)}
            initial="hidden"
            animate={inView ? "show" : "hidden"}
          >
            <h3 className="font-poppins font-semibold text-white text-base mb-8">
              Perjalanan Saya
            </h3>
            <div className="relative">
              <div
                className="absolute left-3.5 top-0 bottom-0 w-px"
                style={{ background: "rgba(255,255,255,0.07)" }}
              />
              <div className="space-y-6">
                {timeline.map((item, i) => (
                  <motion.div
                    key={item.year}
                    variants={fadeUp(0.2 + i * 0.1)}
                    initial="hidden"
                    animate={inView ? "show" : "hidden"}
                    className="flex items-start gap-6 pl-10 relative"
                  >
                    <div
                      className="absolute left-3 top-1.5 w-2 h-2 rounded-full -translate-x-1/2"
                      style={{ background: "#a855f7", boxShadow: "0 0 8px rgba(168,85,247,0.6)" }}
                    />
                    <div
                      className="flex-1 rounded-xl p-4"
                      style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.07)" }}
                    >
                      <span className="text-purple-400 text-xs font-semibold tracking-wider uppercase">
                        {item.year}
                      </span>
                      <p className="text-gray-400 text-sm mt-1">{item.event}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            <motion.div
              variants={fadeUp(0.6)}
              initial="hidden"
              animate={inView ? "show" : "hidden"}
              className="mt-10 p-5 pl-6"
              style={{ borderLeft: "2px solid rgba(168,85,247,0.3)" }}
            >
              <p className="text-gray-500 italic text-sm leading-relaxed">
                &quot;Code is poetry. Saya percaya setiap problem memiliki
                solusi elegan yang menunggu untuk ditemukan.&quot;
              </p>
              <p className="text-purple-400 text-xs mt-2">— Your Name</p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
