import type { CSSProperties } from "react";
import Link from "next/link";
import { MadpopImage } from "@/components/madpop-image";

export function BirthdaySection() {
  return (
    <section data-v="home" className="bday" id="birthday">
      <div className="w">
        {"\n "}
        <div className="tk">
          {"\n  "}
          <div className="tk-l">
            {"\n   "}
            <span className="tk-eb cond">{"✦ Birthday offer ✦"}</span>
            {"\n   "}
            <h2 className="sp">
              <span className="tk-hl">
                <span className="wd">
                  <span style={{ "--wi": "0" } as CSSProperties}>{"20%"}</span>
                </span>{" "}
                <span className="wd">
                  <span style={{ "--wi": "1" } as CSSProperties}>{"off"}</span>
                </span>
              </span>{" "}
              <span className="wd">
                <span style={{ "--wi": "2" } as CSSProperties}>{"for"}</span>
              </span>{" "}
              <span className="wd">
                <span style={{ "--wi": "3" } as CSSProperties}>{"your"}</span>
              </span>{" "}
              <span className="wd">
                <span style={{ "--wi": "4" } as CSSProperties}>
                  {"birthday"}
                </span>
              </span>
            </h2>
            {"\n   "}
            <p className="tk-lead">
              {
                "Flat 20% off on a minimum bill value of ₹2,000 and above. Applies to every flavour."
              }
            </p>
            {"\n   "}
            <ul className="tk-terms cond">
              <li>{"Min. bill ₹2,000"}</li>
              <li>{"Every flavour"}</li>
              <li>{"On your birthday"}</li>
            </ul>
            {"\n   "}
            <div className="tk-cta">
              <Link className="tk-btn cond" href="/#items">
                {"Shop the tubs "}
                <b aria-hidden="true">{"→"}</b>
              </Link>
            </div>
            {"\n  "}
          </div>
          {"\n  "}
          <div className="tk-r" aria-hidden="true">
            {"\n      "}
            <svg className="tk-stamp" viewBox="0 0 120 120">
              <defs>
                <path
                  id="tkc"
                  d="M60 60m-44 0a44 44 0 1 1 88 0a44 44 0 1 1-88 0"
                ></path>
              </defs>
              <circle
                cx="60"
                cy="60"
                r="56"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.2"
                strokeDasharray="2 4"
              ></circle>
              <text
                fontSize="11.5"
                letterSpacing="3.2"
                fill="currentColor"
                style={
                  {
                    fontFamily: "'Barlow Condensed',sans-serif",
                    fontWeight: "700",
                  } as CSSProperties
                }
              >
                <textPath href="#tkc">{"HAPPY BIRTHDAY ✦ MADPOP ✦ "}</textPath>
              </text>
              <text
                x="60"
                y="68"
                textAnchor="middle"
                fontSize="24"
                fill="currentColor"
              >
                {"✦"}
              </text>
            </svg>
            {"\n   "}
            <div className="tk-off">
              <b>
                {"20"}
                <sup>{"%"}</sup>
              </b>
              <span className="cond">{"Off"}</span>
            </div>
            {"\n   "}
            <i
              className="tk-sp"
              style={{ left: "14%", top: "70%", "--d": ".2s" } as CSSProperties}
            >
              {"✦"}
            </i>
            <i
              className="tk-sp"
              style={
                { left: "58%", top: "12%", "--d": "1.1s" } as CSSProperties
              }
            >
              {"✦"}
            </i>
            <i
              className="tk-sp"
              style={{ left: "86%", top: "46%", "--d": "2s" } as CSSProperties}
            >
              {"✦"}
            </i>
            {"\n  "}
          </div>
          {"\n  "}
          <MadpopImage
            loading="lazy"
            alt=""
            className="tk-img"
            src="/images/brand-logo-1a4316d4.webp"
          />
          {"\n "}
        </div>
        {"\n"}
      </div>
    </section>
  );
}
