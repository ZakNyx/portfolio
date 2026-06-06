import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { useInView } from "../../hooks/useInView";
import { AnimatedText } from "../ui/AnimatedText";

const STATS = [
  { value: "20+", label: "Repositories" },
  { value: "1337", label: "School Alumni" },
  { value: "∞", label: "Coffees drank" },
];

const About: React.FC = () => {
  const { ref: sectionRef, inView } = useInView<HTMLElement>({
    threshold: 0.15,
  });

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative py-16 lg:py-24 overflow-hidden"
    >
      {/* Soft background glow */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden>
        <div
          className="absolute right-0 top-1/2 -translate-y-1/2 w-[400px] h-[400px] rounded-full blur-[100px] glow-orb-green"
        />
      </div>

      <div className="section-container relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: text */}
          <div>
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="section-label"
            >
              Who I am
            </motion.div>

            <AnimatedText
              text="Crafting digital experiences that matter"
              className="heading-lg mb-6"
              delay={0.1}
              mode="words"
            />

            {[
              "Hello there, I'm Zakaria, a software developer based in Morocco. Alumni of 1337 School (42 Network), where I've developed strong fundamentals in systems programming, algorithms, and software architecture.",
              "I'm passionate about building things that live on the internet, from low-level C code to full-stack web applications. I care deeply about performance, clean code, and user experience.",
            ].map((para, i) => (
              <motion.p
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{
                  duration: 0.5,
                  delay: 0.3 + i * 0.12,
                  ease: "easeOut",
                }}
                className="body-lg mb-4"
              >
                {para}
              </motion.p>
            ))}

            {/* Social links */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.7 }}
              className="flex gap-3 mt-8"
            >
              <a
                href="https://github.com/ZakNyx"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-xl glass flex items-center justify-center text-[var(--text-muted)] hover:text-green-400 hover:border-green-500/30 transition-all duration-200"
                aria-label="GitHub"
              >
                <svg
                  className="w-4 h-4"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.44 9.8 8.21 11.39.6.11.82-.26.82-.58v-2.03c-3.34.72-4.04-1.61-4.04-1.61-.55-1.39-1.34-1.76-1.34-1.76-1.09-.75.08-.73.08-.73 1.21.08 1.84 1.24 1.84 1.24 1.07 1.84 2.81 1.31 3.49 1 .11-.78.42-1.31.76-1.61-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.12-.3-.54-1.52.12-3.18 0 0 1.01-.32 3.3 1.23A11.5 11.5 0 0112 5.8c1.02.005 2.04.138 3 .404 2.29-1.55 3.29-1.23 3.29-1.23.66 1.66.25 2.88.12 3.18.77.84 1.24 1.91 1.24 3.22 0 4.61-2.81 5.63-5.49 5.92.43.37.81 1.1.81 2.22v3.29c0 .32.22.7.83.58C20.57 21.8 24 17.3 24 12c0-6.63-5.37-12-12-12z" />
                </svg>
              </a>
              <a
                href="https://www.linkedin.com/in/zakaria-ihirri-814bb6188/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-xl glass flex items-center justify-center text-[var(--text-muted)] hover:text-green-400 hover:border-green-500/30 transition-all duration-200"
                aria-label="LinkedIn"
              >
                <svg
                  className="w-4 h-4"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                </svg>
              </a>
            </motion.div>

            {/* ── CV Download button ── */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.85 }}
              className="mt-2"
            >
              <ResumeDownloadButton />
            </motion.div>
          </div>

          {/* Right: stats + image */}
          <div className="flex flex-col gap-8">
            {/* Profile card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{
                duration: 0.7,
                ease: [0.34, 1.56, 0.64, 1],
                delay: 0.2,
              }}
              className="glass-card p-6 text-center relative overflow-hidden"
            >
              {/* Shimmer */}
              <div
                className="absolute inset-0 pointer-events-none opacity-30 shimmer-overlay"
                aria-hidden
              />
              <img
                src="https://avatars.githubusercontent.com/u/69282671?v=4"
                alt="Zakaria IHIRRI's GitHub avatar"
                className="w-20 h-20 rounded-full mx-auto mb-3 border-2 border-green-500/30"
                loading="lazy"
              />
              <p className="font-semical text-[var(--text-primary)] mb-0.5">
                Zakaria IHIRRI
              </p>
              <p className="text-xs text-[var(--text-faint)]">
                @ZakNyx · 1337 School Alumni
              </p>
              <div className="flex items-center justify-center gap-1.5 mt-3">
                <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
                <span className="text-xs text-green-400">Available</span>
              </div>
            </motion.div>

            {/* Stats grid */}
            <div className="grid grid-cols-3 gap-4">
              {STATS.map(({ value, label }, i) => (
                <motion.div
                  key={label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.3 + i * 0.1 }}
                  className="glass-card p-4 text-center"
                >
                  <p className="heading-md gradient-text mb-1">{value}</p>
                  <p className="text-xs text-[var(--text-faint)]">{label}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;

/* ────────────────────────────────────────────────── Resume Download section ────────────────────────────────────────────── */
interface ResumeOption {
  lang: string;
  icon: React.ReactNode;
  href: string;
  filename: string;
}

const RESUME_OPTIONS: ResumeOption[] = [
  {
    lang: "Français",
    icon: (
      <svg
        className="w-5 h-3.5 rounded shadow-sm border border-white/10 shrink-0"
        viewBox="0 0 3 2"
      >
        <rect width="1" height="2" fill="#002395" />
        <rect x="1" width="1" height="2" fill="#FFFFFF" />
        <rect x="2" width="1" height="2" fill="#ED2939" />
      </svg>
    ),
    href: "/Zakaria_IHIRRI_RESUME_FR.pdf",
    filename: "Zakaria_IHIRRI_CV_FR.pdf",
  },
  {
    lang: "English",
    icon: (
      <svg
        className="w-5 h-3.5 rounded shadow-sm border border-white/10 shrink-0"
        viewBox="0 0 60 30"
      >
        <rect width="60" height="30" fill="#012169" />
        <path d="M0,0 L60,30 M60,0 L0,30" stroke="#FFF" strokeWidth="6" />
        <path d="M0,0 L60,30 M60,0 L0,30" stroke="#C8102E" strokeWidth="4" />
        <path d="M30,0 L30,30 M0,15 L60,15" stroke="#FFF" strokeWidth="10" />
        <path d="M30,0 L30,30 M0,15 L60,15" stroke="#C8102E" strokeWidth="6" />
      </svg>
    ),
    href: "/Zakaria_IHIRRI_RESUME_ENG.pdf",
    filename: "Zakaria_IHIRRI_CV_EN.pdf",
  },
];

function ResumeDownloadButton() {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  // Close on outside click
  useEffect(() => {
    if (!open) return;
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, [open]);

  // Close on Escape
  useEffect(() => {
    if (!open) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", handler);
    return () => document.removeEventListener("keydown", handler);
  }, [open]);

  return (
    <div ref={ref} className="relative inline-block">
      {/* Trigger button */}
      <button
        id="resume-download-btn"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-haspopup="true"
        className="flex items-center gap-2 px-4 py-2.5 rounded-xl glass border border-[var(--border-bright)] text-sm font-semibold text-[var(--text-primary)] hover:border-green-500/50 hover:text-green-300 transition-all duration-200 group"
      >
        {/* Download icon */}
        <svg
          className="w-4 h-4 text-green-400 group-hover:-translate-y-0.5 transition-transform duration-200"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
          />
        </svg>
        Download CV
        {/* Chevron */}
        <motion.svg
          animate={{ rotate: open ? 180 : 0 }}
          transition={{ duration: 0.2 }}
          className="w-3 h-3 text-[var(--text-muted)]"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2.5}
            d="M19 9l-7 7-7-7"
          />
        </motion.svg>
      </button>

      {/* Dropdown */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -6, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.96 }}
            transition={{ duration: 0.18, ease: "easeOut" }}
            className="absolute left-0 top-full mt-2 z-50 min-w-[180px] glass rounded-xl border border-[var(--border)] shadow-card overflow-hidden"
            role="menu"
            aria-label="Select CV language"
          >
            {RESUME_OPTIONS.map(({ lang, icon, href, filename }, i) => (
              <motion.a
                key={lang}
                href={href}
                download={filename}
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.06 }}
                onClick={() => setOpen(false)}
                role="menuitem"
                className="flex items-center gap-3 px-4 py-3 text-sm text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-white/5 transition-colors duration-150 group/item"
              >
                {/* Flag Icon */}
                {icon}

                {/* Lang label */}
                <span className="font-medium flex-1">{lang}</span>

                {/* Arrow that appears on hover */}
                <svg
                  className="w-3.5 h-3.5 opacity-0 group-hover/item:opacity-100 -translate-x-1 group-hover/item:translate-x-0 transition-all duration-150"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
                  />
                </svg>
              </motion.a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
