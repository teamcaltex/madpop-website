"use client";

import { useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { initializeMotion } from "@/lib/site-motion";

export function MotionController({ menu }: { menu: boolean }) {
  const router = useRouter();
  const marker = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    // Preserve old shared links while giving the catalogue a real route.
    if (!menu && location.hash === "#details") router.replace("/menu#popcorn");
    const root = marker.current!.closest<HTMLElement>(".madpop-site")!;
    let cleanup = initializeMotion(menu, root);
    const preference = matchMedia("(prefers-reduced-motion:reduce)");
    const restart = () => {
      cleanup();
      cleanup = initializeMotion(menu, root);
    };
    preference.addEventListener("change", restart);
    return () => {
      preference.removeEventListener("change", restart);
      cleanup();
    };
  }, [menu, router]);
  return <span ref={marker} hidden />;
}
