import type { CSSProperties } from "react";
import Link from "next/link";
import { MadpopImage } from "@/components/madpop-image";

export function CelebrationsSection() {
  return (
    <section data-v="home" style={{ paddingTop: "0" } as CSSProperties}>
      <div className="w split">
        {"\n "}
        <div className="ph">
          <MadpopImage
            style={{ height: "auto" }}
            loading="lazy"
            alt="Freshly popped buttery popcorn for parties and celebrations"
            src="/images/brand-logo-1a4316d4.webp"
          />
        </div>
        {"\n "}
        <div>
          <span className="eb cond">{"Party tubs & catering"}</span>
          <h2 className="sp">
            <span className="wd">
              <span style={{ "--wi": "0" } as CSSProperties}>{"Pops"}</span>
            </span>{" "}
            <span className="wd">
              <span style={{ "--wi": "1" } as CSSProperties}>{"for"}</span>
            </span>{" "}
            <span className="wd">
              <span style={{ "--wi": "2" } as CSSProperties}>{"every"}</span>
            </span>{" "}
            <span className="wd">
              <span style={{ "--wi": "3" } as CSSProperties}>
                {"celebration"}
              </span>
            </span>
          </h2>
          {"\n  "}
          <p className="lead">
            {
              "Birthdays, movie nights and office mornings. Tell us your date and headcount and we’ll send a fixed price within a day."
            }
          </p>
          {"\n  "}
          <p className="chips" style={{ marginTop: "22px" } as CSSProperties}>
            <span className="cond">{"Birthdays"}</span>
            <span className="cond">{"Movie nights"}</span>
            <span className="cond">{"Office snacks"}</span>
            <span className="cond">{"Party tubs"}</span>
          </p>
          {"\n  "}
          <Link
            className="pill cond"
            href="/#visit"
            style={{ position: "static", transform: "none" } as CSSProperties}
          >
            {"Request a quote"}
          </Link>
        </div>
        {"\n"}
      </div>
    </section>
  );
}
