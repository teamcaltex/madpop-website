import type { CSSProperties } from "react";

export function StorySection() {
  return (
    <section
      data-v="home"
      id="story"
      style={{ paddingTop: "0" } as CSSProperties}
    >
      <div className="w">
        {"\n "}
        <span className="eb cond">{"Our story"}</span>
        {"\n "}
        <div className="pops" aria-hidden="true">
          <div className="pr">
            {
              "POP ✦ POP ✦ POP ✦ POP ✦ POP ✦ POP ✦ POP ✦ POP ✦ POP ✦ POP ✦ POP ✦ POP ✦ POP ✦ "
            }
          </div>
          <div className="pr o">
            {
              "POP ✦ POP ✦ POP ✦ POP ✦ POP ✦ POP ✦ POP ✦ POP ✦ POP ✦ POP ✦ POP ✦ POP ✦ POP ✦ "
            }
          </div>
        </div>
        {"\n "}
        <div className="g" style={{ marginTop: "10px" } as CSSProperties}>
          <div>
            <span className="num">{"N°01"}</span>
            <h2 style={{ fontSize: "34px" } as CSSProperties} className="sp">
              <span className="wd">
                <span style={{ "--wi": "0" } as CSSProperties}>{"Fresh"}</span>
              </span>{" "}
              <span className="wd">
                <span style={{ "--wi": "1" } as CSSProperties}>
                  {"kernels,"}
                </span>
              </span>
              <br />
              <span className="wd">
                <span style={{ "--wi": "2" } as CSSProperties}>{"popped"}</span>
              </span>{" "}
              <span className="wd">
                <span style={{ "--wi": "3" } as CSSProperties}>{"in"}</span>
              </span>{" "}
              <span className="wd">
                <span style={{ "--wi": "4" } as CSSProperties}>{"small"}</span>
              </span>{" "}
              <span className="wd">
                <span style={{ "--wi": "5" } as CSSProperties}>
                  {"batches"}
                </span>
              </span>
            </h2>
          </div>
          <div>
            <span className="num">{"N°02"}</span>
            <h2 style={{ fontSize: "34px" } as CSSProperties} className="sp">
              <span className="wd">
                <span style={{ "--wi": "0" } as CSSProperties}>{"Real"}</span>
              </span>{" "}
              <span className="wd">
                <span style={{ "--wi": "1" } as CSSProperties}>
                  {"butter,"}
                </span>
              </span>
              <br />
              <span className="wd">
                <span style={{ "--wi": "2" } as CSSProperties}>{"never"}</span>
              </span>{" "}
              <span className="wd">
                <span style={{ "--wi": "3" } as CSSProperties}>{"from"}</span>
              </span>{" "}
              <span className="wd">
                <span style={{ "--wi": "4" } as CSSProperties}>{"a"}</span>
              </span>{" "}
              <span className="wd">
                <span style={{ "--wi": "5" } as CSSProperties}>{"packet"}</span>
              </span>
            </h2>
          </div>
          <div>
            <span className="num">{"N°03"}</span>
            <h2 style={{ fontSize: "34px" } as CSSProperties} className="sp">
              <span className="wd">
                <span style={{ "--wi": "0" } as CSSProperties}>{"Popped"}</span>
              </span>{" "}
              <span className="wd">
                <span style={{ "--wi": "1" } as CSSProperties}>{"all"}</span>
              </span>{" "}
              <span className="wd">
                <span style={{ "--wi": "2" } as CSSProperties}>{"day,"}</span>
              </span>
              <br />
              <span className="wd">
                <span style={{ "--wi": "3" } as CSSProperties}>{"still"}</span>
              </span>{" "}
              <span className="wd">
                <span style={{ "--wi": "4" } as CSSProperties}>{"warm"}</span>
              </span>{" "}
              <span className="wd">
                <span style={{ "--wi": "5" } as CSSProperties}>{"when"}</span>
              </span>{" "}
              <span className="wd">
                <span style={{ "--wi": "6" } as CSSProperties}>{"you"}</span>
              </span>{" "}
              <span className="wd">
                <span style={{ "--wi": "7" } as CSSProperties}>{"arrive"}</span>
              </span>
            </h2>
          </div>
        </div>
        {"\n "}
        <p style={{ marginTop: "26px" } as CSSProperties} className="cond eb">
          {"small batches / honest corn / a little madness"}
        </p>
        {"\n"}
      </div>
    </section>
  );
}
