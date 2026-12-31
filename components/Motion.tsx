"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";

/** ورود پله‌ای، حرکت وابسته به اسکرول و نور دنبال‌کنندهٔ موس */
export default function Motion() {
  const path = usePathname();

  useEffect(() => {
    const onScroll = () => {
      const root = document.documentElement;
      const max = root.scrollHeight - window.innerHeight;
      root.style.setProperty("--progress", String(max > 0 ? window.scrollY / max : 0));
      root.style.setProperty("--hero-shift", `${Math.min(window.scrollY, 500) * 0.18}px`);
    };
    const onPointer = (e: PointerEvent) => {
      const card = (e.target as Element).closest?.<HTMLElement>(".stat-card, .tilt, main .electric");
      if (!card) return;
      const b = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${e.clientX - b.left}px`);
      card.style.setProperty("--my", `${e.clientY - b.top}px`);
      card.style.setProperty("--rx", `${(0.5 - (e.clientY - b.top) / b.height) * 7}deg`);
      card.style.setProperty("--ry", `${((e.clientX - b.left) / b.width - 0.5) * 7}deg`);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("pointermove", onPointer, { passive: true });

    let io: IntersectionObserver | undefined;
    const hidden: HTMLElement[] = [];
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      io = new IntersectionObserver((entries) => {
        entries
          .filter((e) => e.isIntersecting)
          .forEach((e, i) => {
            const el = e.target as HTMLElement;
            el.style.opacity = "";
            el.animate(
              [{ opacity: 0, transform: "translateY(24px)" }, { opacity: 1, transform: "none" }],
              { duration: 600, delay: Math.min(i, 8) * 70, easing: "cubic-bezier(.2,.8,.2,1)", fill: "backwards" },
            );
            io!.unobserve(el);
          });
      });
      document.querySelectorAll<HTMLElement>("main .glass").forEach((el) => {
        if (el.getBoundingClientRect().top > window.innerHeight) {
          el.style.opacity = "0";
          hidden.push(el);
        }
        io!.observe(el);
      });
    }

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("pointermove", onPointer);
      io?.disconnect();
      hidden.forEach((el) => (el.style.opacity = ""));
    };
  }, [path]);

  return <div aria-hidden className="scroll-progress" />;
}
