import React from "react";
import { motion } from "motion/react";
import { useInView } from "../../hooks/useInView";

interface TechBadgeProps {
  name: string;
  icon?: string;
  index?: number;
  color?: string;
}

export const TechBadge: React.FC<TechBadgeProps> = ({
  name,
  icon,
  index = 0,
  color = "var(--purple)",
}) => {
  const { ref, inView } = useInView<HTMLDivElement>({ threshold: 0.1 });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, scale: 0.8 }}
      animate={inView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
      transition={{
        duration: 0.4,
        delay: index * 0.05,
        ease: [0.34, 1.56, 0.64, 1],
      }}
      whileHover={{ scale: 1.08, y: -4 }}
      className="group flex flex-col items-center gap-2 p-4 rounded-2xl glass-card cursor-default select-none"
      style={{ "--badge-color": color } as React.CSSProperties}
    >
      {icon ? (
        <div className="w-8 h-8 flex items-center justify-center shrink-0">
          <img
            src={icon}
            alt={name}
            className="w-full h-full object-contain"
            loading="lazy"
          />
        </div>
      ) : (
        <div
          className="w-8 h-8 rounded-lg flex items-center justify-center text-xs font-black"
          style={{ background: `${color}22`, color }}
        >
          {name.slice(0, 2).toUpperCase()}
        </div>
      )}
      <span className="text-xs font-semibold text-[var(--text-muted)] group-hover:text-[var(--text-primary)] transition-colors duration-150 text-center leading-tight">
        {name}
      </span>
    </motion.div>
  );
};
