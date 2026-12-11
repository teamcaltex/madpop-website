import type { CSSProperties } from "react";

export function StoreLocations() {
  return (
    <section
      data-v="home"
      id="visit"
      style={{ paddingTop: "0" } as CSSProperties}
    >
      <div className="w">
        {"\n "}
        <span className="eb cond">{"Our locations"}</span>
        {"\n "}
        <h2 className="sp">
          <span className="wd">
            <span style={{ "--wi": "0" } as CSSProperties}>{"Find"}</span>
          </span>{" "}
          <span className="wd">
            <span style={{ "--wi": "1" } as CSSProperties}>{"MADPOP"}</span>
          </span>
        </h2>
        {"\n "}
        <p className="live cond">
          <i></i>
          {"Open every day · 10 AM – 10 PM"}
        </p>
        {"\n "}
        <span
          className="kern"
          style={{ left: "58%", top: "10px", "--k": "0s" } as CSSProperties}
        ></span>
        <span
          className="kern"
          style={{ left: "66%", top: "40px", "--k": "0.9s" } as CSSProperties}
        ></span>
        <span
          className="kern"
          style={{ left: "74%", top: "0px", "--k": "1.8s" } as CSSProperties}
        ></span>
        <span
          className="kern"
          style={{ left: "82%", top: "36px", "--k": "2.6s" } as CSSProperties}
        ></span>
        <span
          className="kern"
          style={{ left: "90%", top: "8px", "--k": "0.5s" } as CSSProperties}
        ></span>
        {"\n "}
        <div className="locs">
          {"\n"}
          <a
            className="loc big"
            style={{ "--i": "0" } as CSSProperties}
            target="_blank"
            rel="noopener noreferrer"
            href="https://www.google.com/maps/search/?api=1&query=Gokulam+Galleria+Mavoor+Road+Kozhikode"
          >
            <span className="pin">
              <svg
                viewBox="0 0 24 24"
                width="30"
                height="34"
                fill="currentColor"
              >
                <path d="M12 2a7 7 0 0 0-7 7c0 5 7 13 7 13s7-8 7-13a7 7 0 0 0-7-7z"></path>
                <circle cx="12" cy="9" r="2.7" fill="var(--bg)"></circle>
              </svg>
            </span>
            <small>{"Kozhikode"}</small>
            <h3>{"Gokulam Galleria"}</h3>
            <p>{"Mavoor Road, Kozhikode"}</p>
            <div className="floors">
              <span className="fl">
                <b>{"2nd"}</b>
                <span className="cond">{"Floor"}</span>
                <em>{"MADPOP shop"}</em>
              </span>
              <span className="fl">
                <b>{"3rd"}</b>
                <span className="cond">{"Floor"}</span>
                <em>{"MADPOP shop"}</em>
              </span>
            </div>
            <span className="go">
              {"Directions "}
              <b>{"→"}</b>
            </span>
          </a>
          {"\n"}
          <div className="loc soon" style={{ "--i": "1" } as CSSProperties}>
            <span className="pin">
              <svg
                viewBox="0 0 24 24"
                width="30"
                height="34"
                fill="currentColor"
              >
                <path d="M12 2a7 7 0 0 0-7 7c0 5 7 13 7 13s7-8 7-13a7 7 0 0 0-7-7z"></path>
                <circle cx="12" cy="9" r="2.7" fill="var(--bg)"></circle>
              </svg>
            </span>
            <small>{"Opening soon"}</small>
            <h3>{"Market City"}</h3>
            <p>{"Coming soon"}</p>
            <span className="go">{"Stay tuned ✦"}</span>
          </div>
          {"\n"}
        </div>
        {"\n "}
        <a
          className="mapw"
          href="https://www.google.com/maps/search/?api=1&query=Gokulam+Galleria+Mavoor+Road+Kozhikode"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Open MADPOP Gokulam Galleria in Google Maps"
        >
          <span className="mpin" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="26" height="30" fill="currentColor">
              <path d="M12 2C7.6 2 4 5.5 4 9.9 4 15.5 12 22 12 22s8-6.5 8-12.1C20 5.5 16.4 2 12 2zm0 10.7a2.8 2.8 0 1 1 0-5.6 2.8 2.8 0 0 1 0 5.6z"></path>
            </svg>
          </span>
          <span className="mtx">
            <small className="cond">{"Gokulam Galleria · Mavoor Road"}</small>
            <b>{"Kozhikode, Kerala"}</b>
            <em className="cond">{"Open in Google Maps →"}</em>
          </span>
        </a>
        {"\n "}
        <p style={{ marginTop: "26px" } as CSSProperties}>
          <a
            className="pill cond"
            href="https://wa.me/919995404043"
            target="_blank"
            rel="noopener noreferrer"
            style={{ position: "static", transform: "none" } as CSSProperties}
            data-tip="Chat on WhatsApp · +91 99954 04043"
          >
            {"WhatsApp +91 99954 04043"}
          </a>{" "}
          <a
            className="pill cond"
            target="_blank"
            rel="noopener noreferrer"
            href="https://www.instagram.com/madpop_llp/"
            style={{ position: "static", transform: "none" } as CSSProperties}
            data-tip="@madpop_llp on Instagram"
          >
            {"Follow @madpop_llp"}
          </a>
        </p>
        {"\n"}
      </div>
    </section>
  );
}
