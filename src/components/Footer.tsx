"use client";

import Link from "next/link";
import { Github, Linkedin, Facebook } from "lucide-react";
import { motion } from "framer-motion";

export function Footer() {
  const year = new Date().getFullYear();

  const socialLinks = [
    { icon: Facebook, href: "https://web.facebook.com/ammar.ahmad.538543", label: "Facebook" },
    { icon: Github, href: "https://github.com", label: "GitHub" },
    { icon: Linkedin, href: "https://www.linkedin.com", label: "LinkedIn" },
  ];

  return (
    <footer className="mt-20 border-t border-zinc-800/60">
      <div className="container py-8 flex flex-col md:flex-row items-center justify-between gap-4">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="text-zinc-500 text-sm"
        >
          © {year} Amaar Mazhar. All rights reserved.
        </motion.p>
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-4 text-zinc-300"
        >
          {socialLinks.map((link, index) => {
            const Icon = link.icon;
            return (
              <motion.div
                key={link.label}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.2, rotate: 5 }}
                whileTap={{ scale: 0.95 }}
              >
                <Link
                  aria-label={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[var(--color-primary)] transition-colors inline-flex"
                >
                  <Icon size={18} />
                </Link>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </footer>
  );
}
