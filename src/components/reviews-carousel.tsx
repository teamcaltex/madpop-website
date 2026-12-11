"use client";

import { useEffect, useRef, useState } from "react";

type Review = { name: string; initial: string; text: string };

export function ReviewsCarousel({ reviews }: { reviews: Review[] }) {
  const track = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const activeRef = useRef(0);
  const userAt = useRef(0);
  const go = (index: number) => {
    const element = track.current,
      card = element?.children[index] as HTMLElement | undefined;
    if (element && card)
      element.scrollTo({
        left: card.offsetLeft - (element.clientWidth - card.offsetWidth) / 2,
        behavior: matchMedia("(prefers-reduced-motion: reduce)").matches
          ? "instant"
          : "smooth",
      });
  };
  useEffect(() => {
    const element = track.current;
    if (!element) return;
    const cards = [...element.children] as HTMLElement[];
    let frame = 0,
      visible = false;
    let geometry: { center: number; width: number }[] = [];
    const measure = () => {
      geometry = cards.map((card) => ({
        center: card.offsetLeft + card.offsetWidth / 2,
        width: card.offsetWidth || 1,
      }));
      request();
    };
    const update = () => {
      frame = 0;
      const mid = element.scrollLeft + element.clientWidth / 2;
      let best = 0,
        distance = Infinity;
      cards.forEach((card, index) => {
        const delta = (geometry[index].center - mid) / geometry[index].width;
        const amount = Math.min(1, Math.abs(delta));
        card.style.setProperty("--s", (1 - 0.1 * amount).toFixed(2));
        card.style.setProperty(
          "--ry",
          `${(-Math.max(-1, Math.min(1, delta)) * 14).toFixed(0)}deg`,
        );
        card.style.setProperty("--o", (1 - 0.5 * amount).toFixed(2));
        if (Math.abs(delta) < distance) {
          distance = Math.abs(delta);
          best = index;
        }
      });
      if (activeRef.current !== best) {
        activeRef.current = best;
        setActive(best);
      }
    };
    function request() {
      if (!frame) frame = requestAnimationFrame(update);
    }
    const interact = () => {
      userAt.current = Date.now();
    };
    element.addEventListener("scroll", request, { passive: true });
    ["touchstart", "pointerdown", "wheel"].forEach((name) =>
      element.addEventListener(name, interact, { passive: true }),
    );
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
    });
    observer.observe(element);
    const resize = new ResizeObserver(measure);
    resize.observe(element);
    cards.forEach((card) => resize.observe(card));
    const interval = matchMedia("(prefers-reduced-motion: reduce)").matches
      ? undefined
      : window.setInterval(() => {
          if (visible && !document.hidden && Date.now() - userAt.current > 9000)
            go((activeRef.current + 1) % cards.length);
        }, 3800);
    measure();
    return () => {
      cancelAnimationFrame(frame);
      clearInterval(interval);
      observer.disconnect();
      resize.disconnect();
      element.removeEventListener("scroll", request);
      ["touchstart", "pointerdown", "wheel"].forEach((name) =>
        element.removeEventListener(name, interact),
      );
    };
  }, []);
  return (
    <>
      <div
        ref={track}
        id="rvw"
        className="rvw"
        role="region"
        aria-label="Customer reviews"
        tabIndex={0}
        onKeyDown={(event) => {
          if (!["ArrowRight", "ArrowLeft"].includes(event.key)) return;
          event.preventDefault();
          userAt.current = Date.now();
          go(
            (active + (event.key === "ArrowRight" ? 1 : reviews.length - 1)) %
              reviews.length,
          );
        }}
      >
        {reviews.map((review, index) => (
          <article
            key={review.name}
            className={`rc${active === index ? " act" : ""}`}
          >
            <i className="qm">“</i>
            <div className="st" aria-label="5 stars">
              ★★★★★
            </div>
            <p>{review.text}</p>
            <div className="who">
              <span className="av">{review.initial}</span>
              <b>{review.name}</b>
              <em>Google review</em>
            </div>
          </article>
        ))}
      </div>
      <div className="dots" id="dots" aria-label="Select a review">
        {reviews.map((review, index) => (
          <button
            key={review.name}
            type="button"
            className={active === index ? "on" : undefined}
            aria-label={`Review by ${review.name}`}
            aria-current={active === index ? "true" : undefined}
            onClick={() => {
              userAt.current = Date.now();
              go(index);
            }}
          />
        ))}
      </div>
    </>
  );
}
