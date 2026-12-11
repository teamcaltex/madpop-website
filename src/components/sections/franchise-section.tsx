import type { CSSProperties } from "react";

export function FranchiseSection() {
  return (
    <section data-v="home" className="fran">
      <div className="w">
        {"\n  "}
        <div>
          <span className="eb cond">{"Grow with MADPOP"}</span>
          <h2 className="sp">
            <span className="wd">
              <span style={{ "--wi": "0" } as CSSProperties}>
                {"Franchise"}
              </span>
            </span>{" "}
            <span className="wd">
              <span style={{ "--wi": "1" } as CSSProperties}>{"enquiry"}</span>
            </span>
          </h2>
          <p>
            {
              "Want to bring MADPOP to your city? Talk to us about franchise opportunities, setups and support."
            }
          </p>
          <a
            className="fran-no cond"
            href="https://wa.me/919995404043"
            target="_blank"
            rel="noopener noreferrer"
            data-tip="Chat on WhatsApp · +91 99954 04043"
          >
            {"+91 99954 04043"}
          </a>
        </div>
        {"\n  "}
        <div className="fran-a">
          <a
            className="pill cond"
            href="https://wa.me/919995404043"
            target="_blank"
            rel="noopener noreferrer"
            style={{ position: "static", transform: "none" } as CSSProperties}
            data-tip="Chat on WhatsApp · +91 99954 04043"
          >
            {"WhatsApp us"}
          </a>
          <a
            className="pill cond dk"
            href="https://www.instagram.com/madpop_llp/"
            target="_blank"
            rel="noopener noreferrer"
            style={{ position: "static", transform: "none" } as CSSProperties}
            data-tip="@madpop_llp on Instagram"
          >
            {"Message on Instagram"}
          </a>
        </div>
        {"\n"}
      </div>
    </section>
  );
}
