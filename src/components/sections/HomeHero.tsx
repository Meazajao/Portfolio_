"use client";

import Image from "next/image";
import Container from "@/components/layout/Container";
import {
  Github,
  Linkedin,
  Mail,
  Phone,
  MapPin,
} from "lucide-react";
import { motion } from "framer-motion";

export default function HomeHero() {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="h-full w-full flex items-center">

      <Container>
        <div className="grid gap-10 lg:grid-cols-[380px_1fr] lg:items-stretch">

          {/* CONTACT CARD */}
          <motion.aside
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="lg:h-full"
          >
            <div
              className="
                group relative h-full rounded-[28px]
                bg-(--card) p-6
                ring-1 ring-(--border)
                shadow-[0_20px_60px_rgba(0,0,0,0.12)]
                transition-all duration-300
                hover:-translate-y-1 hover:shadow-[0_28px_90px_rgba(0,0,0,0.16)]
              "
            >
              <div className="flex h-full flex-col">

                {/* Avatar */}
                <div className="flex flex-col items-center text-center">
                  <div
                    className="
                      relative h-36 w-36 rounded-full p-1
                      bg-(--card)
                      ring-1 ring-(--border)
                      shadow-[0_12px_30px_rgba(0,0,0,0.18)]
                      transition-transform duration-300
                      group-hover:scale-[1.03]
                    "
                  >
                    <div className="relative h-full w-full overflow-hidden rounded-full">
                      <Image
                        src="/images/meaza.png"
                        alt="Meaza Efrem"
                        fill
                        className="object-cover"
                        priority
                      />
                    </div>
                  </div>

                  <h2 className="mt-5 text-2xl font-extrabold tracking-tight text-(--text)">
                    Meaza Efrem
                  </h2>

                  <span
                    className="
                      mt-2 inline-flex items-center rounded-full
                      bg-(--accent-soft)
                      px-3 py-1 text-xs font-semibold tracking-wide
                      text-(--accent)
                    "
                  >
                    Fullstack Developer
                  </span>

                  {/* Socials */}
                  <div className="mt-6 flex gap-3">
                    <SocialLink href="https://github.com/Meazajao">
                      <Github size={18} />
                    </SocialLink>
                    <SocialLink href="https://www.linkedin.com/in/meaza-efrem-403863388/">
                      <Linkedin size={18} />
                    </SocialLink>
                    <SocialLink href="mailto:Meaza.efrem@gmail.com">
                      <Mail size={18} />
                    </SocialLink>
                  </div>
                </div>

                {/* Divider */}
                <div className="my-7 h-px w-full bg-(--border)" />

                {/* Contact info */}
                <div className="space-y-3 lg:mt-auto">
                  <ContactRow
                    icon={<Phone size={16} />}
                    label="Call"
                    value="0762794891"
                    href="tel:0762794891"
                  />
                  <ContactRow
                    icon={<Mail size={16} />}
                    label="Email"
                    value="Meaza.efrem@gmail.com"
                    href="mailto:Meaza.efrem@gmail.com"
                  />
                  <ContactRow
                    icon={<MapPin size={16} />}
                    label="Location"
                    value="Stockholm"
                  />
                </div>

                <p className="mt-6 text-center text-xs text-(--muted)">
                  Open to new opportunities and collaborations.
                </p>
              </div>
            </div>
          </motion.aside>

          {/* HERO TEXT */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut", delay: 0.1 }}
            className="flex lg:h-full"
          >
            <div className="flex flex-col justify-center">
              <span className="text-sm font-semibold tracking-wide text-(--accent)">
                INTRODUCTION
              </span>

              <div className="mt-3 h-1 w-12 rounded-full bg-(--accent)" />

              <h1 className="mt-5 text-4xl font-extrabold tracking-tight text-(--text) sm:text-5xl">
                I build modern web experiences
                <br />
                with focus on clarity and quality.
              </h1>

              <p className="mt-6 max-w-xl text-base leading-8 text-(--muted)">
                I’m Meaza, a fullstack developer based in Stockholm.
                I enjoy building thoughtful web applications — from clean
                interfaces to reliable, well-structured code.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <button
                  onClick={() => scrollTo("projects")}
                  className="
                    inline-flex items-center justify-center rounded-full
                    bg-(--accent)
                    px-6 py-3 text-sm font-semibold text-white
                    shadow-md
                    transition-all duration-200
                    hover:-translate-y-0.5 hover:opacity-90
                  "
                >
                  Projects
                </button>

                <button
                  onClick={() => scrollTo("about")}
                  className="
                    inline-flex items-center justify-center rounded-full
                    bg-(--card)
                    px-6 py-3 text-sm font-semibold text-(--text)
                    ring-1 ring-(--border)
                    transition-all duration-200
                    hover:-translate-y-0.5 hover:ring-(--accent)
                  "
                >
                  About / Contact
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}

/* ---------- helpers ---------- */

function SocialLink({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="
        inline-flex h-11 w-11 items-center justify-center rounded-full
        bg-(--card)
        ring-1 ring-(--border)
        text-(--text)
        shadow-sm
        transition-all duration-200
        hover:-translate-y-0.5 hover:text-(--accent)
      "
    >
      {children}
    </a>
  );
}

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
  const inner = (
    <div className="flex items-center gap-4">
      <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-(--accent-soft) text-(--accent)">
        {icon}
      </span>
      <div>
        <div className="text-[11px] font-semibold uppercase tracking-wider text-(--muted)">
          {label}
        </div>
        <div className="text-sm font-semibold text-(--text)">
          {value}
        </div>
      </div>
    </div>
  );

  if (!href) {
    return (
      <div className="rounded-2xl bg-(--card) p-4 ring-1 ring-(--border)">
        {inner}
      </div>
    );
  }

  return (
    <a
      href={href}
      className="
        block rounded-2xl bg-(--card) p-4
        ring-1 ring-(--border)
        transition-all duration-200
        hover:-translate-y-0.5 hover:ring-(--accent)
      "
    >
      {inner}
    </a>
  );
}
