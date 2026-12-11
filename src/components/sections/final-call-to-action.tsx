import type { CSSProperties } from "react";

export function FinalCallToAction() {
  return (
    <section
      data-v="home"
      className="w endcta"
      style={{ textAlign: "center" } as CSSProperties}
    >
      <span className="eb cond">{"See you soon"}</span>
      <h2 className="sp">
        <span className="wd">
          <span style={{ "--wi": "0" } as CSSProperties}>{"Let’s"}</span>
        </span>{" "}
        <span className="wd">
          <span style={{ "--wi": "1" } as CSSProperties}>{"get"}</span>
        </span>{" "}
        <span className="wd">
          <span style={{ "--wi": "2" } as CSSProperties}>{"you"}</span>
        </span>{" "}
        <span className="wd">
          <span style={{ "--wi": "3" } as CSSProperties}>{"a"}</span>
        </span>{" "}
        <span className="wd">
          <span style={{ "--wi": "4" } as CSSProperties}>{"perfect"}</span>
        </span>{" "}
        <span className="wd">
          <span style={{ "--wi": "5" } as CSSProperties}>{"pop"}</span>
        </span>{" "}
        <span className="wd">
          <span style={{ "--wi": "6" } as CSSProperties}>{"today"}</span>
        </span>
      </h2>
      <a
        className="pill cond"
        href="https://www.google.com/maps/place/madpop/data=!4m2!3m1!1s0x3ba65915d6347787:0xbe4e5cca6d63f18a?hl=en"
        target="_blank"
        rel="noopener noreferrer"
        style={{ position: "static", transform: "none" } as CSSProperties}
      >
        {"Find us on Google Maps"}
      </a>
      <a
        className="pill cond ghost"
        href="https://wa.me/919995404043?text=Hi%20MADPOP%2C%20I%27d%20like%20to%20enquire."
        target="_blank"
        rel="noopener noreferrer"
        style={{ position: "static", transform: "none" } as CSSProperties}
        data-tip="Chat on WhatsApp · +91 99954 04043"
      >
        {"WhatsApp us"}
      </a>
    </section>
  );
}
