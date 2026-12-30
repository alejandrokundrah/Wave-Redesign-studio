import { useEffect } from "react";

// Pure CSS exit, so the screen can never get stuck if JavaScript fails.
export function Loader() {
  return (
    <div className="loader" aria-hidden="true">
      <img src="/favicon.png" alt="" width={101} height={101} />
      <span className="loader-bar" />
    </div>
  );
}

const REVEAL =
  ".section-heading, .page-section > h2, .feature-card, .fee-grid > div, .card-grid > li, .about-section > *, .faq-list details, .cta-card, .site-footer > *";

// Scroll reveals, scroll progress, hero parallax and click ripples.
export function useMotion() {
  useEffect(() => {
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;

    const items = Array.from(document.querySelectorAll<HTMLElement>(REVEAL));
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          (entry.target as HTMLElement).dataset["reveal"] = "shown";
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.12 },
    );
    items.forEach((item) => {
      // Stagger neighbours so grids cascade in.
      const index = Array.from(item.parentElement?.children ?? []).indexOf(item);
      item.style.setProperty("--delay", `${Math.max(index, 0) * 90}ms`);
      item.dataset["reveal"] = "hidden";
      observer.observe(item);
    });

    const onScroll = () => {
      const root = document.documentElement;
      const max = root.scrollHeight - root.clientHeight;
      root.style.setProperty("--progress", String(max > 0 ? root.scrollTop / max : 0));
      root.style.setProperty("--parallax", `${Math.min(root.scrollTop / 14, 45)}%`);
    };
    onScroll();

    const onPress = (event: PointerEvent) => {
      if (!(event.target as Element).closest("a, button, summary")) return;
      const ripple = document.createElement("span");
      ripple.className = "ripple";
      ripple.style.left = `${event.clientX}px`;
      ripple.style.top = `${event.clientY}px`;
      ripple.addEventListener("animationend", () => ripple.remove());
      document.body.appendChild(ripple);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("pointerdown", onPress);
    return () => {
      observer.disconnect();
      items.forEach((item) => delete item.dataset["reveal"]);
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("pointerdown", onPress);
    };
  }, []);
}
