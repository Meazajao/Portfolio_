"use client";

import Image from "next/image";
import Container from "@/components/layout/Container";
import { Github, Linkedin, Mail, Phone, MapPin } from "lucide-react";
import { motion } from "framer-motion";

/* ───────── Animation Variants ───────── */

const fadeUp = {
  hidden: { opacity: 0, y: 32, filter: "blur(8px)" },
  show: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.75, ease: [0.22, 1, 0.36, 1] },
  },
};

const stagger = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.1,
    },
  },
};

const cardVariant = {
  hidden: { opacity: 0, y: 40, scale: 0.97, filter: "blur(10px)" },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    filter: "blur(0px)",
    transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] },
  },
};

const lineVariant = {
  hidden: { scaleX: 0, originX: 0 },
  show: {
    scaleX: 1,
    transition: { duration: 0.6, delay: 0.6, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function HomeHero() {
  return (
    <section className="w-full py-20 md:py-28 lg:min-h-screen lg:flex lg:items-center">
      <Container>
        <div className="mx-auto max-w-5xl px-5 sm:px-8">
          <div className="grid gap-14 lg:grid-cols-[300px_1fr] lg:items-center lg:gap-20">

            {/* ───────── CONTACT CARD ───────── */}
            <motion.aside
              variants={cardVariant}
              initial="hidden"
              animate="show"
            >
              <div className="rounded-2xl border border-(--border) bg-(--card) p-7 shadow-[0_4px_32px_rgba(0,0,0,0.05)]">

                {/* Avatar */}
                <div className="flex flex-col items-center text-center">
                  <motion.div
                    initial={{ opacity: 0, scale: 0.85 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.7, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
                    className="relative h-24 w-24 overflow-hidden rounded-full ring-1 ring-(--border)"
                  >
                    <Image
                      src="/images/meaza.png"
                      alt="Meaza Efrem"
                      fill
                      className="object-cover"
                      priority
                    />
                  </motion.div>

                  <motion.h2
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.45 }}
                    className="mt-5 text-2xl font-light tracking-tight"
                  >
                    Meaza Efrem
                  </motion.h2>

                  <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.5, delay: 0.55 }}
                    className="mt-1.5 text-[11px] font-semibold tracking-[0.18em] uppercase text-(--muted)"
                  >
                    Fullstack Developer Student
                  </motion.p>

                  {/* Socials */}
                  <motion.div
                    className="mt-6 flex gap-2.5"
                    initial="hidden"
                    animate="show"
                    variants={{
                      hidden: {},
                      show: { transition: { staggerChildren: 0.08, delayChildren: 0.6 } },
                    }}
                  >
                    {[
                      { href: "https://github.com/Meazajao", icon: <Github size={15} /> },
                      { href: "https://www.linkedin.com/in/meaza-efrem-403863388/", icon: <Linkedin size={15} /> },
                      { href: "mailto:Meaza.efrem@gmail.com", icon: <Mail size={15} /> },
                    ].map(({ href, icon }) => (
                      <motion.a
                        key={href}
                        href={href}
                        target="_blank"
                        rel="noreferrer"
                        variants={{
                          hidden: { opacity: 0, scale: 0.7 },
                          show: { opacity: 1, scale: 1, transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] } },
                        }}
                        className="flex h-9 w-9 items-center justify-center rounded-full border border-(--border) text-(--muted) hover:text-(--accent) hover:border-(--accent) transition-all duration-200"
                      >
                        {icon}
                      </motion.a>
                    ))}
                  </motion.div>
                </div>

                {/* Divider */}
                <motion.div
                  className="my-7 h-px bg-(--border)"
                  initial={{ scaleX: 0, originX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 0.6, delay: 0.7, ease: [0.22, 1, 0.36, 1] }}
                />

                {/* Contact rows */}
                <motion.div
                  className="space-y-2.5"
                  initial="hidden"
                  animate="show"
                  variants={{
                    hidden: {},
                    show: { transition: { staggerChildren: 0.09, delayChildren: 0.75 } },
                  }}
                >
                  {[
                    { icon: <Phone size={13} />, label: "Phone", value: "0762794891", href: "tel:0762794891" },
                    { icon: <Mail size={13} />, label: "Email", value: "Meaza.efrem@gmail.com", href: "mailto:Meaza.efrem@gmail.com" },
                    { icon: <MapPin size={13} />, label: "Location", value: "Stockholm" },
                  ].map((row) => (
                    <motion.div
                      key={row.label}
                      variants={{
                        hidden: { opacity: 0, x: -12 },
                        show: { opacity: 1, x: 0, transition: { duration: 0.4, ease: "easeOut" } },
                      }}
                    >
                      <ContactRow {...row} />
                    </motion.div>
                  ))}
                </motion.div>

                {/* Status */}
                <motion.div
                  className="mt-7 flex items-center justify-center gap-2"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.5, delay: 1.1 }}
                >
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-(--accent) opacity-40" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-(--accent)" />
                  </span>
                  <span className="text-[11px] text-(--muted) tracking-wide">
                    Open to opportunities
                  </span>
                </motion.div>

              </div>
            </motion.aside>

            {/* ───────── HERO TEXT ───────── */}
            <motion.div
              variants={stagger}
              initial="hidden"
              animate="show"
            >
              <motion.p
                variants={fadeUp}
                className="text-[11px] font-semibold tracking-[0.25em] uppercase text-(--accent) mb-6"
              >
                Introduction
              </motion.p>

              <motion.h1
                variants={fadeUp}
                className="text-5xl sm:text-6xl font-light tracking-tight leading-[1.1]"
              >
                Hi, I'm Meaza —
                <br />
                <span className="italic text-(--accent)">
                  Fullstack Developer
                </span>
                <br />
                focused on JavaScript.
              </motion.h1>

              <motion.div
                variants={lineVariant}
                className="mt-8 h-px w-12 bg-(--accent)"
              />

              <motion.p
                variants={fadeUp}
                className="mt-8 text-sm leading-[1.9] text-(--muted) max-w-md"
              >
                I'm a Fullstack Developer student based in Stockholm, driven to
                continuously improve and contribute meaningfully to a team.
                I want to build clean, intuitive web experiences that create real value.
              </motion.p>
            </motion.div>

          </div>
        </div>
      </Container>
    </section>
  );
}


/* ───────── Helper ───────── */

function ContactRow({
  icon,
  label,
  value,
  href,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  href?: string;
}) {
  const content = (
    <div className="flex items-center gap-3">
      <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-(--accent-soft) text-(--accent)">
        {icon}
      </span>
      <div>
        <div className="text-[10px] font-semibold uppercase tracking-wider text-(--muted) mb-0.5">
          {label}
        </div>
        <div className="text-xs font-medium">
          {value}
        </div>
      </div>
    </div>
  );

  return href ? (
    <a href={href} className="block rounded-xl px-3 py-2.5 hover:bg-(--accent-soft) transition">
      {content}
    </a>
  ) : (
    <div className="block rounded-xl px-3 py-2.5">
      {content}
    </div>
  );
}