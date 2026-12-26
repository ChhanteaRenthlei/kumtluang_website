"use client";

import { useEffect, useState } from "react";
import { nav } from "@/lib/site";

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState("");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const elements = nav
      .map((n) => document.getElementById(n.id))
      .filter((el): el is HTMLElement => el !== null);
    if (!elements.length || !("IntersectionObserver" in window)) return;

    const io = new IntersectionObserver(
      (entries) => {
        const hit = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (hit[0]?.target.id) setActiveId(hit[0].target.id);
      },
      { rootMargin: "-30% 0px -55% 0px", threshold: [0.05, 0.25, 0.5] }
    );
    elements.forEach((el) => io.observe(el));

    const resetTop = () => {
      if (window.scrollY < 160) setActiveId("");
    };
    window.addEventListener("scroll", resetTop, { passive: true });
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", resetTop);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled || open
          ? "border-b border-line/80 bg-white/90 backdrop-blur-xl"
          : "border-b border-transparent bg-white/75 backdrop-blur-md"
      }`}
    >
      <div className="mx-auto flex h-[72px] max-w-6xl items-center justify-between px-6">
        <a
          href="/#top"
          onClick={() => {
            setOpen(false);
            setActiveId("");
          }}
          className="flex shrink-0 flex-col leading-none"
        >
          <span className="text-[17px] font-semibold tracking-[-0.02em] text-ink">
            Kumtluang OPC
          </span>
          <span className="mt-1 text-[10px] font-medium uppercase tracking-[0.18em] text-slate-500">
            Private Limited
          </span>
        </a>

        <nav aria-label="Primary navigation" className="hidden items-center gap-8 md:flex">
          {nav.map((item) => (
            <a
              key={item.id}
              href={item.href}
              className={`text-sm font-medium transition ${
                activeId === item.id
                  ? "text-wh-blue"
                  : "text-slate-600 hover:text-ink"
              }`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <a
          href="/#contact"
          className="hidden whitespace-nowrap rounded-full bg-wh-navy px-5 py-2 text-[13px] font-semibold text-white transition hover:bg-wh-blue md:inline-block"
        >
          Contact
        </a>

        <button
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="grid h-9 w-9 place-items-center rounded-full border border-line text-ink md:hidden"
        >
          <svg
            viewBox="0 0 24 24"
            className="h-5 w-5"
            fill="none"
            stroke="currentColor"
            strokeWidth={1.8}
            strokeLinecap="round"
            aria-hidden="true"
          >
            <path d={open ? "M6 6l12 12M18 6L6 18" : "M4 7h16M4 12h16M4 17h16"} />
          </svg>
        </button>
      </div>

      {open && (
        <nav
          aria-label="Mobile navigation"
          className="border-t border-line bg-white px-6 pb-5 pt-2 md:hidden"
        >
          {nav.map((item) => (
            <a
              key={item.id}
              href={item.href}
              onClick={() => setOpen(false)}
              className="block py-3 text-[15px] font-medium text-ink"
            >
              {item.label}
            </a>
          ))}
          <a
            href="/#contact"
            onClick={() => setOpen(false)}
            className="mt-3 block w-full rounded-full bg-wh-navy py-2.5 text-center text-sm font-semibold text-white"
          >
            Contact
          </a>
        </nav>
      )}
    </header>
  );
}
