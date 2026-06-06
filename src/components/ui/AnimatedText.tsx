import React from "react";
import { motion } from "motion/react";
import { useInView } from "../../hooks/useInView";

interface AnimatedTextProps {
  text: string;
  className?: string;
  delay?: number;
  mode?: "words" | "chars" | "lines";
  once?: boolean;
}

/** Staggered text reveal */
export const AnimatedText: React.FC<AnimatedTextProps> = ({
  text,
  className = "",
  delay = 0,
  mode = "words",
  once = true,
}) => {
  const { ref, inView } = useInView<HTMLDivElement>({ threshold: 0.2, once });

  const container = {
    hidden: {},
    visible: {
      transition: { staggerChildren: 0.04, delayChildren: delay },
    },
  };

  const child = {
    hidden: { opacity: 0, y: 20, filter: "blur(4px)" },
    visible: {
      opacity: 1,
      y: 0,
      filter: "blur(0px)",
      transition: { duration: 0.5, ease: "easeOut" as const },
    },
  };

  if (mode === "chars") {
    return (
      <motion.div
        ref={ref}
        className={`${className} overflow-hidden`}
        variants={container}
        initial="hidden"
        animate={inView ? "visible" : "hidden"}
        aria-label={text}
      >
        {text.split("").map((char, i) => (
          <motion.span
            key={i}
            variants={child}
            className="inline-block"
            style={{ whiteSpace: char === " " ? "pre" : undefined }}
          >
            {char === " " ? "\u00A0" : char}
          </motion.span>
        ))}
      </motion.div>
    );
  }

  return (
    <motion.div
      ref={ref}
      className={className}
      variants={container}
      initial="hidden"
      animate={inView ? "visible" : "hidden"}
    >
      {text.split(" ").map((word, i) => (
        <span key={i} className="inline-block overflow-hidden mr-[0.25em]">
          <motion.span className="inline-block" variants={child}>
            {word}
          </motion.span>
        </span>
      ))}
    </motion.div>
  );
};
