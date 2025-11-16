"use client";

import { motion } from "framer-motion";
import { ExternalLink, Github } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { TechIcon } from "./TechIcon";

type Props = {
  title: string;
  description: string;
  tech: string[];
  href: string;
  github?: string;
  imageSrc?: string;
  imageAlt?: string;
};

export function ProjectCard({ title, description, tech, href, github, imageSrc, imageAlt }: Props) {
  const containerVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
      },
    },
  };

  const imageVariants = {
    hidden: { opacity: 0, scale: 0.95 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.6,
      },
    },
    hover: {
      scale: 1.05,
      transition: {
        duration: 0.3,
      },
    },
  };

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-100px" }}
      variants={containerVariants}
      whileHover={{ y: -8 }}
      className="group relative h-full"
    >
      <article
        onClick={() => window.open(href, "_blank", "noopener,noreferrer")}
        className="cursor-pointer overflow-hidden rounded-2xl border border-zinc-800 bg-[var(--color-surface)] h-full flex flex-col shadow-lg transition-all duration-300 hover:shadow-xl hover:shadow-[var(--color-primary)]/20"
        aria-label={`${title} — open project`}
        role="button"
      >
        <motion.div
          className="relative w-full h-48 sm:h-56 md:h-64 lg:aspect-[16/10] lg:h-auto bg-gradient-to-br from-zinc-900 to-zinc-800 overflow-hidden"
          variants={imageVariants}
          whileHover="hover"
        >
          {imageSrc && (
            <Image
              src={imageSrc}
              alt={imageAlt || title}
              fill
              className="object-cover object-center"
              sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, (max-width: 1024px) 33vw, 400px"
              priority={false}
              quality={85}
            />
          )}
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300" />
        </motion.div>
        <div className="p-5 flex-1 flex flex-col">
          <motion.h3
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.1 }}
            className="text-white font-semibold text-lg"
          >
            {title}
          </motion.h3>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.15 }}
            className="mt-2 text-sm text-zinc-400 flex-1"
          >
            {description}
          </motion.p>
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="mt-4 flex flex-wrap gap-2"
          >
            {tech.map((t, index) => (
              <motion.div
                key={t}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.2 + index * 0.05 }}
                whileHover={{ scale: 1.1 }}
                className="rounded-full border border-zinc-700/70 px-3 py-1 text-xs text-zinc-300 hover:border-[var(--color-primary)] hover:text-[var(--color-primary)] transition-all duration-200 flex items-center gap-1"
              >
                <TechIcon tech={t} size={14} />
                <span>{t}</span>
              </motion.div>
            ))}
          </motion.div>
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.25 }}
            className="mt-4 flex items-center gap-3 pt-4 border-t border-zinc-700/50"
          >
            <motion.div
              whileHover={{ x: 4 }}
              className="text-zinc-400 text-sm inline-flex items-center gap-1 group-hover:text-[var(--color-primary)] transition-colors"
            >
              <ExternalLink size={16} /> Click to open
            </motion.div>
            {github && (
              <Link
                href={github}
                target="_blank"
                onClick={(e) => e.stopPropagation()}
                className="text-zinc-300 hover:text-[var(--color-primary)] inline-flex items-center gap-1 transition-colors"
              >
                <motion.div whileHover={{ rotate: 360 }} transition={{ duration: 0.5 }}>
                  <Github size={16} />
                </motion.div>
                Code
              </Link>
            )}
          </motion.div>
        </div>
      </article>
      <div className="pointer-events-none absolute inset-0 rounded-2xl bg-gradient-to-t from-black/0 to-transparent opacity-0 group-hover:opacity-10 transition-opacity duration-300" />
    </motion.div>
  );
}
