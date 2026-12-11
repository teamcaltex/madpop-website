import type { CSSProperties } from "react";

export function Intro() {
  return (
    <div id="intro" aria-hidden="true">
      <div className="box">
        <span className="brand-word">{"MADPOP"}</span>
        <span
          className="kern"
          style={{ left: "-34px", top: "-6px", "--k": "0s" } as CSSProperties}
        ></span>
        <span
          className="kern"
          style={{ left: "40%", top: "-24px", "--k": ".5s" } as CSSProperties}
        ></span>
        <span
          className="kern"
          style={{ right: "-30px", top: "4px", "--k": ".9s" } as CSSProperties}
        ></span>
        <span
          className="kern"
          style={{ right: "12%", top: "-30px", "--k": "1.3s" } as CSSProperties}
        ></span>
        <div className="bar">
          <i></i>
        </div>
      </div>
    </div>
  );
}
