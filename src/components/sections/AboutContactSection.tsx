import Image from "next/image";
import Container from "@/components/layout/Container";

export default function AboutContactSection() {
  return (
    <div className="h-full flex items-center py-24">
      <Container>
        <div className="mx-auto max-w-5xl">

          <div className="grid gap-20 lg:grid-cols-2 lg:items-center">

            {/* LEFT — Text */}
            <div className="space-y-10">

              {/* Label */}
              <div className="flex items-center gap-3">
                <div className="h-px w-8 bg-(--accent)" />
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-(--accent)">
                  About
                </span>
              </div>

              {/* Heading */}
              <h2 className="text-4xl font-bold leading-[1.15] tracking-tight text-(--text)">
                Focused on growth<br />
                and meaningful<br />
                contribution
              </h2>

              {/* Body */}
              <div className="space-y-5 text-(--muted) leading-[1.8] text-base">
                <p>
                  I'm a Fullstack JavaScript student at IT-Högskolan in Stockholm.
                  Driven by curiosity and a desire to continuously sharpen my skills
                  while contributing meaningfully to a team.
                </p>
                <p>
                  I value calm focus — sitting with my coffee, refining details,
                  thinking carefully through problems, and building structured,
                  user-friendly solutions that support real business goals.
                </p>
              </div>

              {/* Divider */}
              <div className="h-px w-full bg-(--border)" />

              {/* LIA Card */}
              <div className="space-y-5">
                <p className="text-sm font-semibold uppercase tracking-[0.15em] text-(--text)">
                  Open to internship (LIA)
                </p>

                <div className="grid grid-cols-2 gap-4">
                  {[
                    { label: "LIA 1", period: "Autumn 2026", weeks: "Week 25–42" },
                    { label: "LIA 2", period: "Spring 2027", weeks: "Week 2–21" },
                  ].map((lia) => (
                    <div
                      key={lia.label}
                      className="rounded-xl border border-(--border) bg-(--card) px-5 py-4 space-y-1"
                    >
                      <span className="text-xs font-semibold uppercase tracking-[0.15em] text-(--accent)">
                        {lia.label}
                      </span>
                      <p className="text-sm font-semibold text-(--text)">
                        {lia.period}
                      </p>
                      <p className="text-xs text-(--muted)">{lia.weeks}</p>
                    </div>
                  ))}
                </div>
              </div>

            </div>

            {/* RIGHT — Image */}
            <div className="relative aspect-3/4 overflow-hidden rounded-2xl">
              <Image
                src="/images/coffee.jpg"
                alt="Focused coding session"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-linear-to-t from-black/20 to-transparent" />
            </div>

          </div>

        </div>
      </Container>
    </div>
  );
}