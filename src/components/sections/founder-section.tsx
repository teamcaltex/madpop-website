export function FounderSection() {
  return (
    <section data-v="home" className="fdr" id="founder">
      <div className="w">
        <div className="fdr-card">
          {"\n "}
          <div className="fdr-visual" aria-hidden="true">
            <span className="fdr-ring r1"></span>
            <span className="fdr-ring r2"></span>
            <span className="fdr-ring r3"></span>
            <span className="fdr-mono">{"AR"}</span>
            <span className="fdr-spark s1">{"✦"}</span>
            <span className="fdr-spark s2">{"✦"}</span>
            <span className="fdr-spark s3">{"✦"}</span>
          </div>
          {"\n "}
          <div className="fdr-copy">
            {"\n  "}
            <span className="eb cond">{"Meet the Founder"}</span>
            {"\n  "}
            <h2 className="fdr-name">{"Mr. Anas Rahman"}</h2>
            {"\n  "}
            <span className="fdr-role">{"Founder · MADPOP"}</span>
            {"\n  "}
            <p className="fdr-line">
              {
                "The driving force behind MADPOP’s flavour-first madness — turning everyday snacks into moments of fun, creativity, and a little bit of magic."
              }
            </p>
            {"\n  "}
            <div className="fdr-tags">
              <span>{"Vision"}</span>
              <span>{"Flavour"}</span>
              <span>{"Fun"}</span>
            </div>
            {"\n "}
          </div>
          {"\n"}
        </div>
      </div>
    </section>
  );
}
