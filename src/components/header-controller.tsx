"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { haptic } from "@/lib/motion-scope";

export function HeaderController({
  logo,
  navigation,
  contact,
}: {
  logo: ReactNode;
  navigation: ReactNode;
  contact: ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const header = useRef<HTMLElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    document.body.classList.toggle("menu-open", open);
    const nav = header.current?.querySelector("nav");
    if (nav && toggle.current) {
      const rect = toggle.current.getBoundingClientRect();
      nav.style.setProperty("--mx", `${rect.left + rect.width / 2}px`);
      nav.style.setProperty("--my", `${rect.top + rect.height / 2}px`);
      let current = location.pathname === "/menu" ? "/menu#popcorn" : "/";
      if (location.pathname !== "/menu" && scrollY >= innerHeight * 0.6) {
        current = "";
        for (const id of ["visit", "aboutmp", "items"]) {
          const section = document.getElementById(id);
          const bounds = section?.getBoundingClientRect();
          if (
            bounds &&
            bounds.top <= innerHeight * 0.4 &&
            bounds.bottom > innerHeight * 0.4
          ) {
            current = `/#${id}`;
            break;
          }
        }
      }
      nav.querySelectorAll<HTMLAnchorElement>("a.ml").forEach((link) => {
        const active = link.getAttribute("href") === current;
        link.classList.toggle("cur", active);
        if (active) link.setAttribute("aria-current", "page");
        else link.removeAttribute("aria-current");
      });
    }
    return () => document.body.classList.remove("menu-open");
  }, [open]);
  useEffect(() => {
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        toggle.current?.focus();
      }
    };
    const closeOnDesktop = () => {
      if (window.innerWidth > 820) setOpen(false);
    };
    // Keep keyboard focus within the open mobile navigation.
    const trapFocus = (event: KeyboardEvent) => {
      if (!document.body.classList.contains("menu-open") || event.key !== "Tab")
        return;
      const items = [
        ...(header.current?.querySelectorAll<HTMLElement>("a,button") ?? []),
      ].filter(
        (el) =>
          el.getClientRects().length &&
          getComputedStyle(el).visibility !== "hidden",
      );
      const first = items[0],
        last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last?.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first?.focus();
      }
    };
    document.addEventListener("keydown", closeOnEscape);
    document.addEventListener("keydown", trapFocus);
    window.addEventListener("resize", closeOnDesktop);
    return () => {
      document.removeEventListener("keydown", closeOnEscape);
      document.removeEventListener("keydown", trapFocus);
      window.removeEventListener("resize", closeOnDesktop);
    };
  }, []);
  return (
    <header
      ref={header}
      onClickCapture={(event) => {
        if ((event.target as Element).closest("a")) setOpen(false);
      }}
    >
      {logo}
      {navigation}
      {contact}
      <button
        ref={toggle}
        type="button"
        className="bt"
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
        aria-controls="site-navigation"
        onClick={() => {
          if (!open) haptic(8);
          setOpen((value) => !value);
        }}
      >
        <i />
        <i />
      </button>
    </header>
  );
}
