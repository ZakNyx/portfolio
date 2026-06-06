import React, { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { MagneticButton } from "../ui/MagneticButton";

const ROLES = [
  "Software Developer",
  "1337 School Alumni",
  "Full-Stack Builder",
  "Systems Programmer",
];

const Hero: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayedRole, setDisplayedRole] = useState(ROLES[0]);
  const [isTyping, setIsTyping] = useState(false);

  // Scroll-driven parallax
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });
  const heroOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "12%"]);
  const imgY = useTransform(scrollYProgress, [0, 1], ["0%", "6%"]);

  // Typewriter cycling role
  useEffect(() => {
    const cycle = () => {
      setIsTyping(true);
      const next = (roleIndex + 1) % ROLES.length;
      const nextRole = ROLES[next];
      let i = 0;
      const interval = setInterval(() => {
        setDisplayedRole(nextRole.slice(0, i + 1));
        i++;
        if (i >= nextRole.length) {
          clearInterval(interval);
          setRoleIndex(next);
          setIsTyping(false);
        }
      }, 60);
    };

    const timer = setTimeout(cycle, 2800);
    return () => clearTimeout(timer);
  }, [roleIndex]);

  return (
    <section
      id="hero"
      ref={containerRef}
      className="relative min-h-screen overflow-hidden flex items-center"
      aria-label="Hero section"
    >
      {/* ── Background orbs ── */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden>
        <div
          className="absolute top-0 left-[-10%] w-[700px] h-[700px] rounded-full blur-[140px] opacity-30"
          style={{
            background:
              "radial-gradient(circle, hsl(109,64%,40%) 0%, transparent 70%)",
            animation: "orb-pulse 10s ease-in-out infinite",
          }}
        />
        <div
          className="absolute bottom-[-10%] right-[-5%] w-[600px] h-[600px] rounded-full blur-[120px] opacity-20"
          style={{
            background:
              "radial-gradient(circle, hsl(54,100%,77%) 0%, transparent 70%)",
            animation: "orb-pulse-alt 12s ease-in-out infinite",
          }}
        />
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] rounded-full blur-[100px] opacity-10"
          style={{
            background:
              "radial-gradient(circle, hsl(73,63%,61%) 0%, transparent 70%)",
          }}
        />
      </div>

      {/* ── Dot grid ── */}
      <div
        className="absolute inset-0 pointer-events-none bg-grid-dots"
        aria-hidden
      />

      {/* ── Main layout: split ── */}
      <motion.div
        style={{ opacity: heroOpacity }}
        className="relative z-10 w-full max-w-7xl mx-auto px-6 lg:px-12 pt-24"
      >
        <div className="grid lg:grid-cols-[1fr_auto] gap-8 lg:gap-20 items-center min-h-[calc(100vh-6rem)] py-8 lg:py-0">
          {/* ── LEFT: Text ── */}
          <motion.div
            style={{ y: textY }}
            className="flex flex-col justify-center order-2 lg:order-1"
          >
            {/* Status pill */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, ease: "easeOut", delay: 0.1 }}
              className="inline-flex items-center gap-2 self-start mb-6 lg:mb-8 px-3 py-1.5 rounded-full text-xs font-semibold tracking-wider uppercase border hero-status-pill"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
              Available for opportunities
            </motion.div>

            {/* Giant name: split lines */}
            <div className="mb-4 overflow-hidden">
              <motion.span
                initial={{ y: 120, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{
                  duration: 0.8,
                  ease: [0.25, 0.46, 0.45, 0.94],
                  delay: 0.2,
                }}
                className="block font-ultracal text-[clamp(2.5rem,9vw,8rem)] leading-[0.9] tracking-[-0.04em] text-[var(--text-primary)]"
              >
                Zakaria
              </motion.span>
              <motion.span
                initial={{ y: 120, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{
                  duration: 0.8,
                  ease: [0.25, 0.46, 0.45, 0.94],
                  delay: 0.32,
                }}
                className="block font-ultracal text-[clamp(2.5rem,9vw,8rem)] leading-[0.9] tracking-[-0.04em] gradient-text"
              >
                Ihirri
              </motion.span>
            </div>

            {/* Typewriter role */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6, duration: 0.4 }}
              className="flex items-center gap-2 mb-8 h-8"
            >
              <span className="text-[var(--text-faint)] text-sm font-mono tracking-widest uppercase">
                ›
              </span>
              <span className="text-[var(--text-muted)] text-sm font-mono tracking-wider">
                {displayedRole}
                <span
                  className="inline-block w-[2px] h-[1em] bg-green-400 ml-0.5 align-middle"
                  style={{
                    animation: isTyping ? "none" : "pulse 1s step-end infinite",
                  }}
                />
              </span>
            </motion.div>

            {/* Tagline */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7, duration: 0.5, ease: "easeOut" }}
              className="max-w-lg text-[var(--text-muted)] text-base leading-relaxed mb-10"
            >
              I build things for the web, from low-level C to full-stack apps.
              Alumni of{" "}
              <span className="text-[var(--text-primary)] font-medium">
                1337 School (42 Network)
              </span>
              , obsessed with performance, clean code, and great UX.
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.85, duration: 0.5 }}
              className="flex flex-wrap gap-4"
            >
              <MagneticButton
                as="a"
                href="#projects"
                className="btn-primary inline-flex"
                strength={0.3}
              >
                View Projects
                <svg
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M17 8l4 4m0 0l-4 4m4-4H3"
                  />
                </svg>
              </MagneticButton>
              <MagneticButton
                as="a"
                href="#contact"
                className="btn-ghost inline-flex"
                strength={0.3}
              >
                Get in touch
              </MagneticButton>
            </motion.div>

            {/* Social row: wraps gracefully on mobile */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.1, duration: 0.5 }}
              className="flex flex-wrap items-center gap-x-5 gap-y-2 mt-10 lg:mt-12 pt-6 lg:pt-8 border-t border-[var(--border)]"
            >
              <a
                href="https://github.com/ZakNyx"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-xs text-[var(--text-faint)] hover:text-[var(--text-primary)] transition-colors duration-200"
                aria-label="GitHub"
              >
                <svg
                  className="w-4 h-4"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.44 9.8 8.21 11.39.6.11.82-.26.82-.58v-2.03c-3.34.72-4.04-1.61-4.04-1.61-.55-1.39-1.34-1.76-1.34-1.76-1.09-.75.08-.73.08-.73 1.21.08 1.84 1.24 1.84 1.24 1.07 1.84 2.81 1.31 3.49 1 .11-.78.42-1.31.76-1.61-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.12-.3-.54-1.52.12-3.18 0 0 1.01-.32 3.3 1.23A11.5 11.5 0 0112 5.8c1.02.005 2.04.138 3 .404 2.29-1.55 3.29-1.23 3.29-1.23.66 1.66.25 2.88.12 3.18.77.84 1.24 1.91 1.24 3.22 0 4.61-2.81 5.63-5.49 5.92.43.37.81 1.1.81 2.22v3.29c0 .32.22.7.83.58C20.57 21.8 24 17.3 24 12c0-6.63-5.37-12-12-12z" />
                </svg>
                <span className="font-mono">ZakNyx</span>
              </a>
              <span
                className="hidden sm:block w-px h-4 bg-[var(--border)]"
                aria-hidden
              />
              <span className="text-xs text-[var(--text-faint)] font-mono">
                Morocco · 1337 School Alumni
              </span>
              <span
                className="hidden sm:block w-px h-4 bg-[var(--border)]"
                aria-hidden
              />
              <a
                href="https://www.linkedin.com/in/zakaria-ihirri-814bb6188/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs text-[var(--text-faint)] hover:text-[var(--text-primary)] transition-colors duration-200 font-mono"
              >
                LinkedIn ↗
              </a>
            </motion.div>
          </motion.div>

          {/* ── RIGHT: Photo ── */}
          <motion.div
            style={{ y: imgY }}
            className="relative order-1 lg:order-2 flex justify-center lg:justify-end"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.8, rotate: -3 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{
                duration: 0.9,
                ease: [0.34, 1.56, 0.64, 1],
                delay: 0.3,
              }}
              className="relative mx-4 sm:mx-12"
            >
              {/* Decorative frame */}
              <div
                className="absolute -inset-4 rounded-full opacity-50 profile-glow-ring"
                aria-hidden
              />

              {/* Actual photo */}
              <div className="relative w-[220px] h-[220px] sm:w-[280px] sm:h-[280px] lg:w-[340px] lg:h-[340px] rounded-full overflow-hidden border border-[var(--border-bright)]">
                <img
                  src="/rounded.png"
                  alt="Zakaria IHIRRI"
                  className="w-full h-full object-cover object-top"
                  loading="eager"
                />
                {/* Theme-aware gradient overlay at bottom */}
                <div className="absolute bottom-0 left-0 right-0 h-1/4 bg-fade-to-top" />
              </div>

              {/* Floating badge: 42: hidden on very small screens to avoid overflow */}
              <motion.div
                initial={{ opacity: 0, y: 20, scale: 0.8 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{
                  delay: 0.8,
                  ease: [0.34, 1.56, 0.64, 1],
                  duration: 0.6,
                }}
                className="absolute -left-10 top-1/4 glass rounded-xl px-3 py-2 border border-green-500/30 text-center shadow-glow-sm hidden sm:block animate-float-6s"
              >
                <p className="text-xs text-[var(--text-faint)] font-mono">
                  1337 School
                </p>
                <p className="text-lg font-ultracal gradient-text leading-tight">
                  Alumni
                </p>
              </motion.div>

              {/* Floating badge: Repos */}
              <motion.div
                initial={{ opacity: 0, y: -20, scale: 0.8 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{
                  delay: 1.0,
                  ease: [0.34, 1.56, 0.64, 1],
                  duration: 0.6,
                }}
                className="absolute -right-10 bottom-1/4 glass rounded-xl px-3 py-2 border border-green-500/30 text-center shadow-glow-sm hidden sm:block animate-float-7s"
              >
                <p className="text-xs text-[var(--text-faint)] font-mono">
                  GitHub
                </p>
                <p className="text-lg font-ultracal gradient-text leading-tight">
                  20+ repos
                </p>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>

        {/* ── Scroll indicator ── */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.4, duration: 0.8 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
          aria-hidden
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
            className="flex flex-col items-center gap-1"
          >
            <span className="text-[10px] font-mono tracking-[0.3em] uppercase text-[var(--text-faint)]">
              Scroll
            </span>
            <svg
              className="w-4 h-4 text-[var(--text-faint)]"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M19 9l-7 7-7-7"
              />
            </svg>
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Hero;
