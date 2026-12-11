"use client";

import { useEffect, useRef, useSyncExternalStore, type ReactNode } from "react";
import { burst } from "@/lib/motion-scope";

const categories = [
  { slug: "popcorn", id: "product", label: "Popcorn" },
  { slug: "sweet-corn", id: "corn", label: "Sweet Corn" },
  { slug: "soft-serve", id: "sc", label: "Soft Serve" },
  { slug: "desserts", id: "hc", label: "Desserts & Hot Chocolate" },
];
const subscribe = (callback: () => void) => {
  window.addEventListener("hashchange", callback);
  return () => window.removeEventListener("hashchange", callback);
};
const snapshot = () =>
  Math.max(
    0,
    categories.findIndex(
      (category) => `#${category.slug}` === window.location.hash,
    ),
  );
const serverSnapshot = () => 0;

export function CategoryTabs({ panels }: { panels: ReactNode[] }) {
  const selected = useSyncExternalStore(subscribe, snapshot, serverSnapshot);
  const tabs = useRef<HTMLDivElement>(null);
  useEffect(() => {
    // Category hashes choose content, not a vertical anchor. Reset after rendering
    // so both new navigations and cached page visits show the menu introduction.
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    const element = tabs.current;
    const active = element?.querySelector<HTMLElement>(
      `#tab-${categories[selected].id}`,
    );
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    element?.scrollTo({
      left: (active?.offsetLeft ?? 24) - 24,
      behavior: reduce ? "instant" : "smooth",
    });
    window.dispatchEvent(new Event("madpop:panel"));
  }, [selected]);
  const choose = (index: number) => {
    history.replaceState(history.state, "", `#${categories[index].slug}`);
    window.dispatchEvent(new HashChangeEvent("hashchange"));
    window.scrollTo({ top: 0, behavior: "instant" });
  };
  return (
    <>
      <div
        ref={tabs}
        className="dt"
        role="tablist"
        aria-label="Product categories"
      >
        <span className="ind" aria-hidden="true" />
        {categories.map((category, index) => (
          <button
            key={category.id}
            id={`tab-${category.id}`}
            role="tab"
            type="button"
            className={selected === index ? "on" : undefined}
            aria-selected={selected === index}
            aria-controls={category.id}
            tabIndex={selected === index ? 0 : -1}
            onClick={(event) => {
              choose(index);
              if (!matchMedia("(prefers-reduced-motion: reduce)").matches)
                burst(
                  event.currentTarget.parentElement!,
                  event.clientX,
                  event.clientY,
                  10,
                );
            }}
            onKeyDown={(event) => {
              const next =
                event.key === "ArrowRight"
                  ? (index + 1) % 4
                  : event.key === "ArrowLeft"
                    ? (index + 3) % 4
                    : event.key === "Home"
                      ? 0
                      : event.key === "End"
                        ? 3
                        : -1;
              if (next < 0) return;
              event.preventDefault();
              choose(next);
              tabs.current
                ?.querySelector<HTMLButtonElement>(
                  `#tab-${categories[next].id}`,
                )
                ?.focus();
            }}
          >
            {category.label}
          </button>
        ))}
      </div>
      {categories.map((category, index) => (
        <div
          key={category.id}
          id={category.id}
          className={`pn${selected === index ? " enter" : ""}`}
          role="tabpanel"
          aria-labelledby={`tab-${category.id}`}
          hidden={selected !== index}
          tabIndex={0}
        >
          {panels[index]}
        </div>
      ))}
    </>
  );
}
