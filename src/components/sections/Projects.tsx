import React from "react";
import { motion } from "motion/react";
import { useInView } from "../../hooks/useInView";
import { ProjectCard, type Project } from "../ui/ProjectCard";

const PROJECTS: Project[] = [
  {
    title: "ft_transcendence",
    description:
      "Full-stack multiplayer Pong game with real-time gameplay, user authentication, chat, and tournament system. The capstone project at 1337 School (42 Network).",
    tags: ["TypeScript", "NestJS", "React", "WebSocket", "PostgreSQL", "Docker"],
    github: "https://github.com/ZakNyx/ft_transcendence",
    featured: true,
    year: "2024",
  },
  {
    title: "ThePlayground",
    description:
      "My personal portfolio and playground, which is the very site you're looking at. Built with React, Vite, Tailwind, and Motion for smooth, fluid animations.",
    tags: ["React", "TypeScript", "Tailwind", "Motion", "Vite"],
    github: "https://github.com/ZakNyx/ThePlayground",
    featured: true,
    year: "2025",
  },
  {
    title: "minishell",
    description:
      "A POSIX-compliant Unix shell implemented in C, supporting pipes, redirections, environment variables, and built-in commands.",
    tags: ["C", "Unix", "Shell", "Parsing"],
    github: "https://github.com/ZakNyx/minishell",
    year: "2023",
  },
  {
    title: "push_swap",
    description:
      "Efficient sorting algorithm in C using two stacks and a limited instruction set. Achieves optimal sorts with minimal moves.",
    tags: ["C", "Algorithms", "Data Structures"],
    github: "https://github.com/ZakNyx/push_swap",
    year: "2023",
  },
  {
    title: "philosophers",
    description:
      "Classic concurrency problem solved in C, simulating N philosophers dining with threads, mutexes, and deadlock prevention.",
    tags: ["C", "Threads", "Mutex", "Concurrency"],
    github: "https://github.com/ZakNyx/philosophers",
    year: "2023",
  },
  {
    title: "cub3D",
    description:
      "Ray-casting 3D engine inspired by Wolfenstein 3D, built from scratch in C using MiniLibX for rendering.",
    tags: ["C", "Ray-casting", "3D", "Graphics", "MiniLibX"],
    github: "https://github.com/ZakNyx/cub3D",
    year: "2024",
  },
];

const Projects: React.FC = () => {
  const { ref, inView } = useInView<HTMLElement>({ threshold: 0.05 });

  return (
    <section id="projects" ref={ref} className="relative py-16 lg:py-24 overflow-hidden">
      {/* Background accent */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden>
        <div
          className="absolute left-0 top-1/3 w-[500px] h-[500px] rounded-full blur-[120px]"
          style={{ background: "radial-gradient(circle, rgba(58,157,35,0.07) 0%, transparent 70%)" }}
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
            What I've built
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="heading-lg"
          >
            Featured{" "}
            <span className="gradient-text">Projects</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="body-md mt-4 max-w-xl mx-auto"
          >
            A selection of projects I've built, ranging from systems programming at 1337 School to full-stack web
            applications.
          </motion.p>
        </div>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {PROJECTS.map((project, i) => (
            <ProjectCard key={project.title} project={project} index={i} />
          ))}
        </div>

        {/* GitHub CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="text-center mt-12"
        >
          <a
            href="https://github.com/ZakNyx?tab=repositories"
            target="_blank"
            rel="noopener noreferrer"
            id="view-all-repos"
            className="btn-ghost inline-flex"
          >
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.44 9.8 8.21 11.39.6.11.82-.26.82-.58v-2.03c-3.34.72-4.04-1.61-4.04-1.61-.55-1.39-1.34-1.76-1.34-1.76-1.09-.75.08-.73.08-.73 1.21.08 1.84 1.24 1.84 1.24 1.07 1.84 2.81 1.31 3.49 1 .11-.78.42-1.31.76-1.61-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.12-.3-.54-1.52.12-3.18 0 0 1.01-.32 3.3 1.23A11.5 11.5 0 0112 5.8c1.02.005 2.04.138 3 .404 2.29-1.55 3.29-1.23 3.29-1.23.66 1.66.25 2.88.12 3.18.77.84 1.24 1.91 1.24 3.22 0 4.61-2.81 5.63-5.49 5.92.43.37.81 1.1.81 2.22v3.29c0 .32.22.7.83.58C20.57 21.8 24 17.3 24 12c0-6.63-5.37-12-12-12z" />
            </svg>
            View all 20+ repositories on GitHub
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;
