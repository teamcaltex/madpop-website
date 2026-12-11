import type { CSSProperties } from "react";

export function ValuesSection() {
  return (
    <section data-v="home">
      <div className="w">
        {"\n "}
        <span className="eb cond">{"Why MADPOP"}</span>
        <h2 className="sp">
          <span className="wd">
            <span style={{ "--wi": "0" } as CSSProperties}>{"Popped"}</span>
          </span>{" "}
          <span className="wd">
            <span style={{ "--wi": "1" } as CSSProperties}>{"fresh,"}</span>
          </span>{" "}
          <span className="wd">
            <span style={{ "--wi": "2" } as CSSProperties}>{"packed"}</span>
          </span>{" "}
          <span className="wd">
            <span style={{ "--wi": "3" } as CSSProperties}>{"warm,"}</span>
          </span>{" "}
          <span className="wd">
            <span style={{ "--wi": "4" } as CSSProperties}>{"shared"}</span>
          </span>{" "}
          <span className="wd">
            <span style={{ "--wi": "5" } as CSSProperties}>{"loud"}</span>
          </span>
        </h2>
        {"\n "}
        <div
          className="g"
          style={
            {
              gridTemplateColumns: "repeat(auto-fit,minmax(200px,1fr))",
            } as CSSProperties
          }
        >
          {"\n  "}
          <div>
            <span className="num">{"N°01"}</span>
            <h3
              className="num"
              style={
                { fontSize: "26px", color: "var(--brown)" } as CSSProperties
              }
            >
              {"Popped fresh daily"}
            </h3>
            <p className="q">{"Nothing you buy was popped yesterday."}</p>
          </div>
          {"\n  "}
          <div>
            <span className="num">{"N°02"}</span>
            <h3
              className="num"
              style={
                { fontSize: "26px", color: "var(--brown)" } as CSSProperties
              }
            >
              {"Honest ingredients"}
            </h3>
            <p className="q">
              {"Real butter, good corn and nothing you can’t pronounce."}
            </p>
          </div>
          {"\n  "}
          <div>
            <span className="num">{"N°03"}</span>
            <h3
              className="num"
              style={
                { fontSize: "26px", color: "var(--brown)" } as CSSProperties
              }
            >
              {"Made by people"}
            </h3>
            <p className="q">
              {"Every batch is seasoned by hand, not by a machine."}
            </p>
          </div>
          {"\n  "}
          <div>
            <span className="num">{"N°04"}</span>
            <h3
              className="num"
              style={
                { fontSize: "26px", color: "var(--brown)" } as CSSProperties
              }
            >
              {"Made to share"}
            </h3>
            <p className="q">
              {"Big tubs, bigger smiles, and always room for one more hand."}
            </p>
          </div>
          {"\n "}
        </div>
        {"\n"}
      </div>
    </section>
  );
}
