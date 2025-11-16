"use client";
import { motion } from "framer-motion";
import { Linkedin, Github, Facebook } from "lucide-react";
import Link from "next/link";
import { ProjectCard } from "@/components/ProjectCard";
import { NavBar } from "@/components/NavBar";
import { Footer } from "@/components/Footer";
import ClientContactForm from "@/components/ClientContactForm";
import { TechIcon } from "@/components/TechIcon";

export default function Home() {
  return (
    <div className="min-h-screen">
      <NavBar />

      <main className="container">
        {/* Hero */}
        <section id="home" className="min-h-[90vh] flex flex-col lg:flex-row items-center gap-10 pt-24">
          <motion.div
            className="flex-1"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="text-zinc-400 mb-3"
            >
              Hello, my name is
            </motion.p>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="heading font-[var(--font-heading)]"
            >
              Hi, I&rsquo;m <span className="text-[var(--color-primary)]">Amaar Mazhar</span>
            </motion.h1>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.5 }}
              className="mt-4 h-8 text-xl text-zinc-300 font-medium"
            >
              <TypingTexts texts={["Full Stack Developer", "React Enthusiast", "Problem Solver"]} />
            </motion.div>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6, duration: 0.5 }}
              className="mt-5 max-w-2xl text-zinc-400"
            >
              I&rsquo;m passionate about building modern, user-friendly web applications using the latest technologies like
              Next.js, React, Node.js, and MongoDB.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7, duration: 0.5 }}
              className="mt-8 flex flex-wrap gap-4"
            >
              <motion.a
                href="#contact"
                className="btn-primary"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Hire Me
              </motion.a>
              <motion.a
                href="#projects"
                className="btn-outline"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                View Projects
              </motion.a>
              <motion.a
                href="/Resume.pdf"
                download="Amaar_Mazhar_Resume.pdf"
                className="btn-outline inline-flex items-center gap-2"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5M16.5 12L12 16.5m0 0L7.5 12m4.5 4.5V3" />
                </svg>
                Download Resume
              </motion.a>
            </motion.div>
          </motion.div>
          <motion.div
            className="flex-1 flex items-center justify-center"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <div className="relative">
              <motion.div
                className="absolute inset-0 rounded-full blur-2xl opacity-60"
                style={{ boxShadow: "0 0 80px 20px rgba(124,58,237,0.35)" }}
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ repeat: Infinity, duration: 3 }}
              />
              <motion.img
                src="https://i.ibb.co/0y7Bp8Z3/Zoom-in-on-the-image-slightly-replace-the-backgro-1760951500041.png"
                alt="Amaar Mazhar headshot"
                className="relative z-10 h-56 w-56 md:h-72 md:w-72 rounded-full border-4 border-[var(--color-primary)] object-cover"
                whileHover={{ scale: 1.05 }}
                transition={{ type: "spring", stiffness: 300, damping: 10 }}
              />
            </div>
          </motion.div>
        </section>

        {/* About */}
        <section id="about" className="py-24">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="heading mb-8"
          >
            About Me
          </motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="text-zinc-300 leading-7"
            >
              Hi, I&rsquo;m Amaar Mazhar, an aspiring Full Stack Web Developer with a passion for creating modern and engaging web experiences. I recently began my journey in web development and am excited about learning new technologies, building projects, and continuously improving my skills.
              <br />
              I enjoy solving problems, turning ideas into functional applications, and exploring creative ways to make the web more interactive and user-friendly. As a motivated and dedicated learner, I am eager to take on challenges, grow as a developer, and contribute to meaningful projects that make an impact.
            </motion.p>
            <div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {[
                  "HTML",
                  "CSS",
                  "TailwindCSS",
                  "JavaScript",
                  "React.js",
                  "Node.js",
                  "Express.js",
                  "MongoDB",
                ].map((skill, index) => (
                  <motion.div
                    key={skill}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: index * 0.05 }}
                    whileHover={{ scale: 1.08, y: -4 }}
                    className="rounded-xl border border-zinc-800 bg-[var(--color-surface)] p-4 text-center text-sm text-zinc-200 hover:border-[var(--color-primary)] transition-all duration-300 cursor-pointer group"
                  >
                    <div className="flex justify-center mb-2">
                      <TechIcon tech={skill} size={28} />
                    </div>
                    <span className="group-hover:text-[var(--color-primary)] transition-colors">{skill}</span>
                  </motion.div>
                ))}
              </div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.4 }}
                className="mt-8"
              >
                <h3 className="text-lg font-semibold text-white mb-3">Education</h3>
                <ul className="list-disc list-inside text-zinc-400 space-y-1">
                  <li>Completed my education in 2025.</li>
                  <li>Matriculation (2023–2025).</li>
                </ul>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Projects */}
        <section id="projects" className="py-24">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="heading mb-10"
          >
            My Projects
          </motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <ProjectCard
              title="FoodiFast"
              description="An online food ordering website with 6 pages, built using Next.js, TypeScript, and Firebase."
              tech={["Next.js", "TypeScript", "TailwindCSS", "Firebase"]}
              href="https://foodi-fast.vercel.app/"
              imageSrc="https://images.pexels.com/photos/1199958/pexels-photo-1199958.jpeg"
              imageAlt="FoodiFast preview"
            />
            <ProjectCard
              title="AffiliateSphere"
              description="An affiliate product site built using Next.js, React, Node/Express.js, and MongoDB. It allows users to explore and buy products by redirecting them to the official product websites."
              tech={["Next.js", "React", "Node.js", "Express.js", "MongoDB"]}
              href="https://affliate-sphere.vercel.app/"
              imageSrc="https://images.pexels.com/photos/5632379/pexels-photo-5632379.jpeg"
              imageAlt="AffiliateSphere preview"
            />
            <ProjectCard
              title="QuickChat"
              description="A real-time chat application built using Next.js, React, Node/Express.js, and MongoDB. It enables real-time chatting, though file sharing may not work properly due to serverless limitations on Vercel."
              tech={["Next.js", "React", "Node.js", "Express.js", "MongoDB"]}
              href="https://quick-chat-five-lemon.vercel.app/"
              imageSrc="https://images.pexels.com/photos/711009/pexels-photo-711009.jpeg"
              imageAlt="QuickChat preview"
            />
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="py-24">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="heading mb-6"
          >
            Get in Touch
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="subheading mb-10"
          >
            Interested in working together? Let&rsquo;s connect!
          </motion.p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="space-y-4"
            >
              <p className="text-zinc-300">
                I&rsquo;m open to freelance, contract, and full-time opportunities. Reach out and I&rsquo;ll get back to you soon.
              </p>
              <div className="flex items-center gap-4">
                <motion.div whileHover={{ scale: 1.2 }} whileTap={{ scale: 0.95 }}>
                  <Link aria-label="Facebook" href="https://web.facebook.com/ammar.ahmad.538543" target="_blank" rel="noopener noreferrer" className="hover:text-[var(--color-primary)] transition-colors"><Facebook /></Link>
                </motion.div>
                <motion.div whileHover={{ scale: 1.2 }} whileTap={{ scale: 0.95 }}>
                  <Link aria-label="LinkedIn" href="https://www.linkedin.com" target="_blank" rel="noopener noreferrer" className="hover:text-[var(--color-primary)] transition-colors"><Linkedin /></Link>
                </motion.div>
                <motion.div whileHover={{ scale: 1.2 }} whileTap={{ scale: 0.95 }}>
                  <Link aria-label="GitHub" href="https://github.com" target="_blank" rel="noopener noreferrer" className="hover:text-[var(--color-primary)] transition-colors"><Github /></Link>
                </motion.div>
              </div>
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.15 }}
                className="pt-1"
              >
                <Link
                  href="https://wa.me/923356216110"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-3 rounded-lg border border-zinc-800 bg-[var(--color-surface)] px-4 py-3 hover:border-[var(--color-primary)] transition-colors"
                >
                  <span className="inline-flex h-6 w-6 items-center justify-center">
                    <svg viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-green-500">
                      <path d="M20.52 3.48A11.94 11.94 0 0 0 12.01 0C5.38 0 .01 5.37.01 12c0 2.11.55 4.19 1.6 6.02L0 24l6.12-1.6A11.92 11.92 0 0 0 12 24c6.63 0 12-5.37 12-12 0-3.2-1.25-6.21-3.48-8.52ZM12 21.5c-1.94 0-3.82-.52-5.47-1.51l-.39-.23-3.63.95.97-3.54-.25-.41A9.5 9.5 0 1 1 21.5 12c0 5.25-4.26 9.5-9.5 9.5Zm5.44-7.13c-.3-.15-1.78-.88-2.06-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.64.07-.3-.15-1.25-.46-2.38-1.47-.88-.78-1.47-1.74-1.64-2.03-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.5h-.57c-.2 0-.52.07-.79.37-.27.3-1.05 1.03-1.05 2.5 0 1.47 1.08 2.9 1.23 3.1.15.2 2.1 3.21 5.08 4.5.71.31 1.27.49 1.7.62.71.23 1.36.2 1.87.12.57-.09 1.78-.73 2.03-1.43.25-.7.25-1.3.17-1.43-.07-.13-.27-.2-.57-.35Z"/>
                    </svg>
                  </span>
                  <span className="text-zinc-200 group-hover:text-[var(--color-primary)] transition-colors">+92 335-6216110</span>
                </Link>
              </motion.div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <ContactForm />
            </motion.div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

import { useEffect, useState } from "react";
function TypingTexts({ texts }: { texts: string[] }) {
  const [textIndex, setTextIndex] = useState(0);
  const [subIndex, setSubIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = texts[textIndex % texts.length];
    const atWordEnd = subIndex === current.length;
    const atWordStart = subIndex === 0;

    const speed = deleting ? 40 : 80;
    const delay = atWordEnd && !deleting ? 900 : atWordStart && deleting ? 350 : speed;

    const timer = setTimeout(() => {
      if (!deleting && subIndex < current.length) {
        setSubIndex((v) => v + 1);
      } else if (!deleting && atWordEnd) {
        setDeleting(true);
      } else if (deleting && subIndex > 0) {
        setSubIndex((v) => v - 1);
      } else if (deleting && atWordStart) {
        setDeleting(false);
        setTextIndex((v) => (v + 1) % texts.length);
      }
    }, delay);

    return () => clearTimeout(timer);
  }, [texts, textIndex, subIndex, deleting]);

  return (
    <span className="inline-flex">
      <span>{texts[textIndex % texts.length].slice(0, subIndex)}</span>
      <motion.span
        className="ml-1"
        animate={{ opacity: [0, 1, 0] }}
        transition={{ repeat: Infinity, duration: 1.2 }}
      >
        |
      </motion.span>
    </span>
  );
}

function ContactForm() {
  // use client needed for hooks; split into client component for clarity
  return <ClientContactForm />;
}
