import React from "react";
import { motion } from "motion/react";
import { useInView } from "../../hooks/useInView";
import { TechBadge } from "../ui/TechBadge";

interface TechItem {
  name: string;
  icon: string;
  color?: string;
}

const TECH_CATEGORIES: { category: string; items: TechItem[] }[] = [
  {
    category: "Languages",
    items: [
      {
        name: "C",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/c/c-original.svg",
        color: "#6366f1",
      },
      {
        name: "C++",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/cplusplus/cplusplus-original.svg",
        color: "#8b5cf6",
      },
      {
        name: "TypeScript",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/typescript/typescript-original.svg",
        color: "#3b82f6",
      },
      {
        name: "JavaScript",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg",
        color: "#eab308",
      },
      {
        name: "Python",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg",
        color: "#22c55e",
      },
      {
        name: "Bash",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/bash/bash-original.svg",
        color: "#a8a29e",
      },
    ],
  },
  {
    category: "Frontend",
    items: [
      {
        name: "React",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg",
        color: "#38bdf8",
      },
      {
        name: "Next.js",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nextjs/nextjs-original.svg",
        color: "#e2e8f0",
      },
      {
        name: "Tailwind",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg",
        color: "#06b6d4",
      },
      {
        name: "Motion",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/framermotion/framermotion-original.svg",
        color: "#ec4899",
      },
      {
        name: "HTML5",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/html5/html5-original.svg",
        color: "#f97316",
      },
      {
        name: "CSS3",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/css3/css3-original.svg",
        color: "#6366f1",
      },
    ],
  },
  {
    category: "Backend & DevOps",
    items: [
      {
        name: "NestJS",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nestjs/nestjs-original.svg",
        color: "#f43f5e",
      },
      {
        name: "Node.js",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nodejs/nodejs-original.svg",
        color: "#22c55e",
      },
      {
        name: "PostgreSQL",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postgresql/postgresql-original.svg",
        color: "#6366f1",
      },
      {
        name: "Docker",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/docker/docker-original.svg",
        color: "#38bdf8",
      },
      {
        name: "Nginx",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nginx/nginx-original.svg",
        color: "#22c55e",
      },
      {
        name: "Git",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/git/git-original.svg",
        color: "#f97316",
      },
    ],
  },
];

/** Infinite horizontal marquee */
const Marquee: React.FC<{
  items: TechItem[];
  reverse?: boolean;
  speed?: number;
}> = ({ items, reverse = false, speed = 30 }) => {
  const doubled = [...items, ...items];

  return (
    <div className="overflow-hidden py-2" aria-hidden>
      <motion.div
        className="flex gap-3"
        animate={{ x: reverse ? ["0%", "50%"] : ["0%", "-50%"] }}
        transition={{ duration: speed, repeat: Infinity, ease: "linear" }}
        style={{ width: "max-content" }}
      >
        {doubled.map((item, i) => (
          <div
            key={`${item.name}-${i}`}
            className="flex items-center gap-2 px-4 py-2 rounded-full glass border border-white/5 text-sm text-[var(--text-muted)] whitespace-nowrap"
          >
            {item.icon && (
              <span className="w-4 h-4 flex items-center justify-center shrink-0 opacity-80">
                <img
                  src={item.icon}
                  alt={item.name}
                  className="w-full h-full object-contain"
                />
              </span>
            )}
            <span>{item.name}</span>
          </div>
        ))}
      </motion.div>
    </div>
  );
};

const Technologies: React.FC = () => {
  const { ref, inView } = useInView<HTMLElement>({ threshold: 0.05 });

  // Flatten all items for marquees
  const allItems = TECH_CATEGORIES.flatMap((c) => c.items);
  const mid = Math.floor(allItems.length / 2);

  return (
    <section
      id="technologies"
      ref={ref}
      className="relative py-16 lg:py-24 overflow-hidden"
    >
      {/* Accent */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden>
        <div
          className="absolute right-0 bottom-0 w-[600px] h-[400px] rounded-full blur-[120px] glow-orb-yellow"
        />
      </div>

      <div className="section-container relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="section-label justify-center mx-auto"
          >
            My toolkit
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="heading-lg"
          >
            Technologies & <span className="gradient-text">Skills</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="body-md mt-4 max-w-lg mx-auto"
          >
            From systems programming to modern web development, here is what I
            work with.
          </motion.p>
        </div>

        {/* Category grids */}
        {TECH_CATEGORIES.map(({ category, items }, catIdx) => (
          <div key={category} className="mb-12">
            <motion.h3
              initial={{ opacity: 0, x: -20 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.4, delay: catIdx * 0.1 }}
              className="text-xs font-bold tracking-[0.2em] uppercase text-[var(--text-faint)] mb-4"
            >
              {category}
            </motion.h3>
            <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-3">
              {items.map((tech, i) => (
                <TechBadge
                  key={tech.name}
                  name={tech.name}
                  icon={tech.icon}
                  color={tech.color}
                  index={catIdx * 6 + i}
                />
              ))}
            </div>
          </div>
        ))}

        {/* Marquee strip */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="mt-16 -mx-6 space-y-3"
        >
          <Marquee items={allItems.slice(0, mid)} speed={25} />
          <Marquee items={allItems.slice(mid)} reverse speed={30} />
        </motion.div>
      </div>
    </section>
  );
};

export default Technologies;
