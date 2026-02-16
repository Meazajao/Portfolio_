"use client";

import { useEffect, useState } from "react";

const items = [
  { id: "home", label: "HOME" },
  { id: "projects", label: "PROJECTS" },
  { id: "about", label: "ABOUT / CONTACT" },
];

export default function SideNav() {
  const [active, setActive] = useState("home");

  useEffect(() => {
    const sections = items
      .map((item) => document.getElementById(item.id))
      .filter(Boolean) as HTMLElement[];

    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
       
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (visible?.target?.id) {
          setActive(visible.target.id);
        }
      },
      {
        threshold: [0.4, 0.6], 
      }
    );

    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  const goTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({
      behavior: "smooth",
    });
  };

  return (
    <nav className="fixed right-6 top-28 z-50 hidden lg:block">
      <div className="flex flex-col items-end gap-5">
        {items.map((item) => {
          const isActive = active === item.id;

          return (
            <button
              key={item.id}
              onClick={() => goTo(item.id)}
              className={[
                "relative text-xs font-semibold uppercase tracking-[0.28em]",
                "transition-colors duration-300",
                isActive
                  ? "text-(--accent)"
                  : "text-(--muted) hover:text-(--text)",
              ].join(" ")}
            >
              {item.label}

              {/* Active indicator */}
              {isActive && (
                <span
                  className="
                    absolute -right-3 top-1/2
                    h-1.5 w-1.5 -translate-y-1/2
                    rounded-full bg-(--accent)
                  "
                />
              )}
            </button>
          );
        })}
      </div>
    </nav>
  );
}
