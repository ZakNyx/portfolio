import React from "react";
import { motion } from "motion/react";

const Footer: React.FC = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="relative py-12 border-t border-[var(--border)]">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex flex-col sm:flex-row items-center justify-between gap-4"
        >
          {/* Logo */}
          <a href="#hero" className="font-ultracal text-xl gradient-text" aria-label="Back to top">
            ZI
          </a>

          {/* Copyright */}
          <p className="text-xs text-[var(--text-faint)] text-center">
            © {year}{" "}
            <span className="text-[var(--text-muted)]">Zakaria IHIRRI</span>
            . Built with React, Motion &amp; ❤️
          </p>

          {/* Back to top */}
          <a
            href="#hero"
            id="back-to-top"
            className="flex items-center gap-1.5 text-xs text-[var(--text-faint)] hover:text-green-400 transition-colors duration-200 group"
          >
            Back to top
            <svg
              className="w-3 h-3 group-hover:-translate-y-0.5 transition-transform duration-200"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
            </svg>
          </a>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
