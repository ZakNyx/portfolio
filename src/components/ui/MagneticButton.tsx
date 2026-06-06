import React, { useEffect, useRef } from "react";

interface MagneticButtonProps {
  children: React.ReactNode;
  className?: string;
  strength?: number;
  as?: "button" | "a";
  href?: string;
  target?: string;
  rel?: string;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
}

/** Magnetic button wrapper */
export const MagneticButton: React.FC<MagneticButtonProps> = ({
  children,
  className = "",
  strength = 0.35,
  as: Tag = "button",
  href,
  target,
  rel,
  onClick,
  type = "button",
}) => {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const onMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = (e.clientX - cx) * strength;
      const dy = (e.clientY - cy) * strength;
      el.style.transform = `translate(${dx}px, ${dy}px)`;
    };

    const onLeave = () => {
      el.style.transform = "translate(0px, 0px)";
    };

    el.addEventListener("mousemove", onMove);
    el.addEventListener("mouseleave", onLeave);
    return () => {
      el.removeEventListener("mousemove", onMove);
      el.removeEventListener("mouseleave", onLeave);
    };
  }, [strength]);

  const props: Record<string, unknown> = {
    ref,
    className,
    onClick,
    style: { transition: "transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)" },
  };

  if (Tag === "a") {
    props.href = href;
    props.target = target;
    props.rel = rel;
  } else {
    props.type = type;
  }

  return React.createElement(
    Tag as "button",
    props as React.ButtonHTMLAttributes<HTMLButtonElement>,
    children,
  );
};
