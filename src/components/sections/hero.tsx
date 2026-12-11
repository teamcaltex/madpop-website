import type { CSSProperties } from "react";
import { MadpopImage } from "@/components/madpop-image";

export function Hero() {
  return (
    <main data-v="home" className="hero">
      <div className="fx" aria-hidden="true"></div>
      {"\n "}
      <div className="tags cond">
        {"\n  "}
        <div>
          {"Real butter."}
          <br />
          {"Made with care."}
        </div>
        {"\n  "}
        <div>
          {"Crunchy outside."}
          <br />
          {"Buttery inside."}
        </div>
        {"\n  "}
        <div>
          {"Moments"}
          <br />
          {"worth saving."}
          <b>{"♡"}</b>
        </div>
        {"\n "}
      </div>
      {"\n\n "}
      <div className="stage">
        {"\n  "}
        <span
          className="st"
          style={
            { left: "-1%", top: "-2.4cqw", fontSize: "1.8cqw" } as CSSProperties
          }
        >
          {"✦"}
        </span>
        {"\n  "}
        <h1>
          <span className="sr-only">
            {"MADPOP – Gourmet popcorn and cheese sweet corn in Kozhikode"}
          </span>
          <svg viewBox="0 -246 1000 246" aria-hidden="true" focusable="false">
            <text
              id="ht"
              x="0"
              y="0"
              fontSize="340"
              textLength="1000"
              lengthAdjust="spacingAndGlyphs"
            >
              {"MADPOP"}
            </text>
          </svg>
          <span className="reg-mark hero-reg" aria-hidden="true"></span>
        </h1>
        {"\n  "}
        <p className="n script fresh">
          {"made fresh,"}
          <br />
          {"made with care"}
        </p>
        <span className="ul"></span>
        {"\n\n  "}
        <MadpopImage
          className="pop"
          alt="Fluffy buttery popcorn from MADPOP Kozhikode"
          src="/images/brand-logo-1a4316d4.webp"
          fetchPriority="high"
        />
        {"\n\n  "}
        <p className="n script crisp">
          {"Crunchy"}
          <br />
          {"Golden Pop\n   "}
          <svg
            viewBox="0 0 70 34"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
          >
            <path d="M8 4c-6 12 8 24 50 22M50 20l9 6-10 5"></path>
          </svg>
        </p>
        {"\n  "}
        <p className="n script flaky">
          {"Fluffy"}
          <br />
          {"Layers\n   "}
          <svg
            viewBox="0 0 70 34"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
          >
            <path d="M60 4c4 14-8 22-40 24M28 20l-9 8 12 3"></path>
          </svg>
        </p>
        {"\n  "}
        <svg
          className="st"
          style={
            { left: "65.3%", top: "27.3cqw", width: "2.4cqw" } as CSSProperties
          }
          viewBox="0 0 24 24"
          fill="none"
          stroke="#d9a233"
          strokeWidth="1.6"
          strokeLinecap="round"
        >
          <path d="M2 4l18-3M4 11h18M2 18l18 4"></path>
        </svg>
        {"\n  "}
        <span
          className="st"
          style={
            {
              left: "7.4%",
              top: "29.4cqw",
              fontSize: "1.3cqw",
            } as CSSProperties
          }
        >
          {"✦"}
        </span>
        {"\n  "}
        <span
          className="st"
          style={
            { left: "8.8%", top: "31.2cqw", fontSize: ".8cqw" } as CSSProperties
          }
        >
          {"✦"}
        </span>
        {"\n\n  "}
        <div className="bl">
          {"FLUFFY."}
          <br />
          {"CRUNCHY."}
          <br />
          {"BUTTERY."}
          <span>{"♡"}</span>
          {"\n   "}
          <svg
            viewBox="0 0 260 12"
            fill="none"
            stroke="#6b4a2e"
            strokeWidth="1.6"
            strokeLinecap="round"
          >
            <path d="M2 8c40-6 90 2 130-2s80 0 126 0"></path>
          </svg>
        </div>
        {"\n  "}
        <div className="bm">
          <i>{"— ♡ —"}</i>
          {"A little moment of joy,"}
          <br />
          {"best enjoyed warm.\n   "}
          <svg
            viewBox="0 0 200 12"
            fill="none"
            stroke="#d9a233"
            strokeWidth="1.8"
            strokeLinecap="round"
          >
            <path d="M2 6c10-8 20 8 30 0s20 8 30 0 20 8 30 0 20 8 30 0 20 8 30 0 20 8 30 0"></path>
          </svg>
        </div>
        {"\n  "}
        <div className="br">
          <p className="script">{"Open every day · 10 AM – 10 PM"}</p>
          <a
            className="phno cond"
            href="https://wa.me/919995404043"
            target="_blank"
            rel="noopener noreferrer"
            data-tip="Chat on WhatsApp · +91 99954 04043"
          >
            {"+91 99954 04043"}
          </a>
          <span className="cta2">
            <a
              className="pill cond"
              href="https://wa.me/919995404043?text=Hi%20MADPOP%2C%20I%27d%20like%20to%20enquire."
              target="_blank"
              rel="noopener noreferrer"
              data-tip="Chat on WhatsApp · +91 99954 04043"
            >
              {"Enquire on WhatsApp"}
            </a>
            <a
              className="pill cond ghost"
              href="https://www.google.com/maps/search/?api=1&query=Gokulam+Galleria+Mavoor+Road+Kozhikode"
              target="_blank"
              rel="noopener noreferrer"
            >
              {"Directions"}
            </a>
          </span>
        </div>
        {"\n "}
      </div>
      {"\n"}
      <p className="trust cond">
        <span>{"17 years"}</span>
        <i>{"✦"}</i>
        <span>{"54+ flavours"}</span>
        <i>{"✦"}</i>
        <span>{"Gokulam Galleria, Kozhikode"}</span>
      </p>
      {"\n"}
    </main>
  );
}
