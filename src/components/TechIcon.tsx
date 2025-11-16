"use client";

import { motion } from "framer-motion";
import {
  SiHtml5,
  SiCss3,
  SiTailwindcss,
  SiJavascript,
  SiReact,
  SiNodedotjs,
  SiExpress,
  SiMongodb,
  SiNextdotjs,
  SiTypescript,
  SiFirebase,
} from "react-icons/si";

type TechIconProps = {
  tech: string;
  size?: number;
};

const techIcons: Record<string, React.ComponentType<{ size: number; className: string }>> = {
  HTML: SiHtml5,
  CSS: SiCss3,
  TailwindCSS: SiTailwindcss,
  JavaScript: SiJavascript,
  "React.js": SiReact,
  React: SiReact,
  "Node.js": SiNodedotjs,
  "Express.js": SiExpress,
  Express: SiExpress,
  MongoDB: SiMongodb,
  "Next.js": SiNextdotjs,
  TypeScript: SiTypescript,
  Firebase: SiFirebase,
};

const techColors: Record<string, string> = {
  HTML: "text-orange-500",
  CSS: "text-blue-500",
  TailwindCSS: "text-cyan-400",
  JavaScript: "text-yellow-400",
  "React.js": "text-cyan-400",
  React: "text-cyan-400",
  "Node.js": "text-green-500",
  "Express.js": "text-gray-400",
  Express: "text-gray-400",
  MongoDB: "text-green-600",
  "Next.js": "text-white",
  TypeScript: "text-blue-600",
  Firebase: "text-yellow-500",
};

export function TechIcon({ tech, size = 24 }: TechIconProps) {
  const Icon = techIcons[tech];
  const color = techColors[tech] || "text-zinc-400";

  if (!Icon) {
    return null;
  }

  return (
    <motion.div
      whileHover={{ scale: 1.2, rotate: 5 }}
      whileTap={{ scale: 0.95 }}
      transition={{ type: "spring", stiffness: 400, damping: 10 }}
      className="inline-flex"
    >
      <Icon size={size} className={`${color} transition-colors`} />
    </motion.div>
  );
}
