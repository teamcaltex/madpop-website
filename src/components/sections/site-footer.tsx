import type { CSSProperties } from "react";
import Link from "next/link";
import { MadpopImage } from "@/components/madpop-image";

export function SiteFooter() {
  return (
    <footer>
      <div className="w">
        <div className="g" style={{ margin: "0" } as CSSProperties}>
          {"\n "}
          <div>
            <Link className="logo" href="/" aria-label="MADPOP home">
              <MadpopImage src="/images/brand-logo.webp" alt="" />
              <span className="reg-mark" aria-hidden="true"></span>
            </Link>
            <p className="q" style={{ marginTop: "12px" } as CSSProperties}>
              {
                "Small-batch gourmet popcorn and cheese sweet corn in Kozhikode, popped fresh and packed warm."
              }
            </p>
          </div>
          {"\n "}
          <div>
            <h2 className="cond footer-heading">{"Navigate"}</h2>
            <Link href="/">{"Home"}</Link>
            <Link href="/#items">{"Items"}</Link>
            <Link href="/menu#popcorn">{"Details"}</Link>
            <Link href="/#aboutmp">{"About"}</Link>
            <Link href="/#visit">{"Contact"}</Link>
          </div>
          {"\n "}
          <div>
            <h2 className="cond footer-heading">{"Find us"}</h2>
            <address style={{ fontStyle: "normal" } as CSSProperties}>
              <Link href="/#visit">
                {"Gokulam Galleria, Mavoor Road"}
                <br />
                {"Kozhikode (Calicut), Kerala"}
                <br />
                {"2nd & 3rd floor"}
              </Link>
            </address>
            <Link href="/#visit">{"Market City (coming soon)"}</Link>
            <a
              href="https://www.google.com/maps/place/madpop/data=!4m2!3m1!1s0x3ba65915d6347787:0xbe4e5cca6d63f18a?hl=en"
              target="_blank"
              rel="noopener noreferrer"
            >
              {"Find us on Google Maps ↗"}
            </a>
            <a
              href="https://wa.me/919995404043"
              target="_blank"
              rel="noopener noreferrer"
              data-tip="Chat on WhatsApp · +91 99954 04043"
            >
              {"+91 99954 04043"}
            </a>
            <Link href="/#visit">
              {"Every day"}
              <br />
              {"10 AM – 10 PM"}
            </Link>
            <h2 className="cond footer-heading" style={{ marginTop: "18px" } as CSSProperties}>
              {"Follow"}
            </h2>
            <a
              target="_blank"
              rel="noopener noreferrer"
              href="https://www.instagram.com/madpop_llp/"
              data-tip="@madpop_llp on Instagram"
            >
              <svg
                viewBox="0 0 24 24"
                width="18"
                height="18"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                style={
                  { verticalAlign: "-3px", marginRight: "8px" } as CSSProperties
                }
              >
                <rect x="3" y="3" width="18" height="18" rx="5"></rect>
                <circle cx="12" cy="12" r="4"></circle>
                <circle cx="17.2" cy="6.8" r=".6" fill="currentColor"></circle>
              </svg>
              {"@madpop_llp"}
            </a>
          </div>
          {"\n \n"}
        </div>
        <p
          className="cond"
          style={
            {
              marginTop: "40px",
              fontSize: "13px",
              opacity: ".7",
            } as CSSProperties
          }
        >
          {"© 2026 MADPOP"}
        </p>
      </div>
      <div className="fbig" aria-hidden="true">
        <svg viewBox="0 -252 1000 266">
          <defs>
            <linearGradient
              id="fg"
              gradientUnits="userSpaceOnUse"
              x1="-400"
              y1="0"
              x2="0"
              y2="0"
            >
              <animateTransform
                attributeName="gradientTransform"
                type="translate"
                from="0 0"
                to="1500 0"
                dur="6s"
                repeatCount="indefinite"
              ></animateTransform>
              <stop offset="0" stopColor="#d9a233" stopOpacity="0"></stop>
              <stop offset=".5" stopColor="#f6b82e" stopOpacity=".65"></stop>
              <stop offset="1" stopColor="#d9a233" stopOpacity="0"></stop>
            </linearGradient>
          </defs>
          <text
            id="ft"
            x="0"
            y="0"
            fontSize="300"
            textLength="1000"
            lengthAdjust="spacingAndGlyphs"
            fill="url(#fg)"
            stroke="#d9a233"
            strokeOpacity=".6"
            strokeWidth="2"
            style={
              {
                fontFamily: "var(--font-anton),Impact,sans-serif",
              } as CSSProperties
            }
          >
            {"MADPOP"}
          </text>
        </svg>
        <span className="reg-mark fbig-reg" aria-hidden="true"></span>
      </div>
      {"\n"}
    </footer>
  );
}
