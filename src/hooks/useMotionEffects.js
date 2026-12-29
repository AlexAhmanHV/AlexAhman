import { useEffect } from "react";
import usePrefersReducedMotion from "./usePrefersReducedMotion";

const REVEAL_SELECTOR = [
  ".section .kicker",
  ".section .h2",
  ".section .lede",
  ".card",
].join(", ");

const STAGGER_GROUPS = ".grid.cols-3";

export default function useMotionEffects(routeKey) {
  const prefersReducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const root = document.querySelector("[data-page-shell]");

    if (!root) {
      return undefined;
    }

    const revealElements = Array.from(root.querySelectorAll(REVEAL_SELECTOR));
    const staggerChildren = [];

    root.querySelectorAll(STAGGER_GROUPS).forEach((group) => {
      // Fördröjningen räknas per rad, så att sista kortet i en lång lista inte dröjer.
      // En kolumn (mobil) ger ingen fördröjning alls.
      const columns = getComputedStyle(group).gridTemplateColumns.split(" ").length;
      Array.from(group.children).forEach((child, index) => {
        child.style.setProperty("--stagger-delay", `${(index % columns) * 60}ms`);
        staggerChildren.push(child);
      });
    });

    if (prefersReducedMotion) {
      revealElements.forEach((element) => {
        element.classList.add("is-visible");
      });

      return () => {
        staggerChildren.forEach((child) => {
          child.style.removeProperty("--stagger-delay");
        });
      };
    }

    revealElements.forEach((element) => {
      element.classList.add("motion-reveal");
    });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.14,
        rootMargin: "0px 0px -8% 0px",
      }
    );

    revealElements.forEach((element) => {
      observer.observe(element);
    });

    return () => {
      observer.disconnect();
      revealElements.forEach((element) => {
        element.classList.remove("motion-reveal");
        element.classList.remove("is-visible");
      });
      staggerChildren.forEach((child) => {
        child.style.removeProperty("--stagger-delay");
      });
    };
  }, [prefersReducedMotion, routeKey]);
}
