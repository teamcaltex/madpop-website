"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { MadpopImage } from "@/components/madpop-image";
import flavours from "@/data/soft-serve.json";

export function SoftServe() {
  const [selected, setSelected] = useState(0);
  const [fading, setFading] = useState(false);
  const [description, setDescription] = useState(flavours[0].description);
  const box = useRef<HTMLDivElement>(null);
  const lastInteraction = useRef(0);
  useEffect(() => {
    const timeout = window.setTimeout(() => {
      setDescription(flavours[selected].description);
      setFading(false);
    }, 220);
    return () => clearTimeout(timeout);
  }, [selected]);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let visible = false;
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
    });
    if (box.current) observer.observe(box.current);
    const interval = window.setInterval(() => {
      if (
        !visible ||
        document.hidden ||
        Date.now() - lastInteraction.current < 8000
      )
        return;
      setFading(true);
      setSelected((index) => (index + 1) % flavours.length);
    }, 3200);
    return () => {
      clearInterval(interval);
      observer.disconnect();
    };
  }, []);
  return (
    <div ref={box} className="ft soft">
      <div className="bwr" aria-hidden="true">
        <span className="bw" data-bw="1">
          SOFT SERVE ✦ SOFT SERVE ✦ SOFT SERVE ✦ SOFT SERVE
        </span>
      </div>
      <div className="ftg">
        <div className="ftimg">
          <div className="halo" />
          <div className="sis" data-par=".07">
            {flavours.map((flavour, index) => (
              <MadpopImage
                key={flavour.label}
                className={`si${selected === index ? " on" : ""}${flavour.photo ? " ph" : ""}`}
                alt={flavour.alt}
                src={flavour.image}
                data-photo-cutout={flavour.cutout}
              />
            ))}
          </div>
          {[
            [8, 14, 0],
            [86, 10, 0.7],
            [92, 60, 1.4],
            [14, 80, 2.1],
            [50, 4, 0.3],
          ].map(([left, top, delay], index) => (
            <span
              key={index}
              className="spk"
              aria-hidden="true"
              style={
                {
                  left: `${left}%`,
                  top: `${top}%`,
                  animationDelay: `${delay}s`,
                } as CSSProperties
              }
            >
              ✦
            </span>
          ))}
        </div>
        <div className="ftt">
          <span className="eb cond">Soft Serve</span>
          <h2>
            Creamy swirls,
            <br />2 flavours + 1 mix
          </h2>
          <p className="q sdesc" style={{ opacity: fading ? 0 : 1 }}>
            {description}
          </p>
          <span className="cap cond">2 Flavours + 1 Mix</span>
          <div className="mchips sw">
            {flavours.map((flavour, index) => (
              <button
                key={flavour.label}
                type="button"
                className={selected === index ? "on" : undefined}
                aria-pressed={selected === index}
                onClick={() => {
                  lastInteraction.current = Date.now();
                  if (selected !== index) {
                    setFading(true);
                    setSelected(index);
                  }
                }}
              >
                {flavour.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
