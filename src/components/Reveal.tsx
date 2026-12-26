"use client";

import { useEffect, useRef } from "react";

type Props = {
  children: React.ReactNode;
  delay?: number;
  variant?: "up" | "left" | "scale";
  className?: string;
};

export default function Reveal({
  children,
  delay = 0,
  variant = "up",
  className = "",
}: Props) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const show = () => el.classList.add("in");

    if (typeof window === "undefined" || !("IntersectionObserver" in window)) {
      show();
      return;
    }

    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.94 && rect.bottom > 0) {
      show();
      return;
    }

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          show();
          io.disconnect();
        }
      },
      { threshold: 0.08, rootMargin: "0px 0px -28px 0px" }
    );

    io.observe(el);
    return () => io.disconnect();
  }, []);

  const v =
    variant === "left"
      ? "reveal-left"
      : variant === "scale"
      ? "reveal-scale"
      : "";

  return (
    <div
      ref={ref}
      className={`reveal ${v} ${className}`}
      style={{ ["--d" as string]: `${delay}ms` }}
    >
      {children}
    </div>
  );
}
