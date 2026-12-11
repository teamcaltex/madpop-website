import type { CSSProperties } from "react";

export function AboutSection() {
  return (
    <section
      data-v="home"
      id="aboutmp"
      style={{ paddingTop: "0" } as CSSProperties}
    >
      <div className="w">
        {"\n "}
        <span className="eb cond">{"About MADPOP"}</span>
        {"\n "}
        <h2 className="sp">
          <span className="wd">
            <span style={{ "--wi": "0" } as CSSProperties}>{"Gourmet"}</span>
          </span>{" "}
          <span className="wd">
            <span style={{ "--wi": "1" } as CSSProperties}>{"popcorn."}</span>
          </span>{" "}
          <span className="wd">
            <span style={{ "--wi": "2" } as CSSProperties}>{"Made"}</span>
          </span>{" "}
          <span className="wd">
            <span style={{ "--wi": "3" } as CSSProperties}>{"mad."}</span>
          </span>
        </h2>
        {"\n "}
        <div className="amp">
          {"\n  "}
          <div>
            {"\n   "}
            <p className="lead lg">
              {
                "Welcome to MADPOP, Kerala’s destination for an extraordinary world of popcorn, sweet corn, and delicious treats — backed by "
              }
              <b>{"17 years of experience"}</b>
              {" in making every bite a happy one!"}
            </p>
            {"\n   "}
            <p className="q" style={{ marginTop: "18px" } as CSSProperties}>
              {
                "At MADPOP, we believe every bite should be an experience. With an exciting collection of "
              }
              <b>{"54+ varieties of popcorn"}</b>
              {" and "}
              <b>{"10+ varieties of sweet corn"}</b>
              {
                ", we bring together creativity, flavour, and happiness under one roof."
              }
            </p>
            {"\n    "}
            <p className="q" style={{ marginTop: "18px" } as CSSProperties}>
              {"We’re proud to run "}
              <b>{"two MADPOP outlets"}</b>
              {" at "}
              <b>{"Gokulam Galleria Mall, Kozhikode"}</b>
              {" — one on the "}
              <b>{"2nd floor"}</b>
              {" and another on the "}
              <b>{"3rd floor"}</b>
              {" — so more people can pop into the madness under one roof."}
            </p>
            {"\n  "}
          </div>
          {"\n  "}
          <div className="cheese">
            <div className="drips" aria-hidden="true">
              <i
                style={
                  {
                    left: "6%",
                    "--w": "16px",
                    "--h": "30px",
                    animationDelay: "0s",
                  } as CSSProperties
                }
              ></i>
              <i
                style={
                  {
                    left: "22%",
                    "--w": "12px",
                    "--h": "20px",
                    animationDelay: "0.6s",
                  } as CSSProperties
                }
              ></i>
              <i
                style={
                  {
                    left: "41%",
                    "--w": "18px",
                    "--h": "38px",
                    animationDelay: "0.2s",
                  } as CSSProperties
                }
              ></i>
              <i
                style={
                  {
                    left: "63%",
                    "--w": "13px",
                    "--h": "24px",
                    animationDelay: "0.9s",
                  } as CSSProperties
                }
              ></i>
              <i
                style={
                  {
                    left: "80%",
                    "--w": "17px",
                    "--h": "34px",
                    animationDelay: "0.4s",
                  } as CSSProperties
                }
              ></i>
              <i
                style={
                  {
                    left: "93%",
                    "--w": "11px",
                    "--h": "18px",
                    animationDelay: "1.1s",
                  } as CSSProperties
                }
              ></i>
            </div>
            <span className="cond tagc">{"Signature"}</span>
            <h3>{"Cheese Sweet Corn & Signature Caramel"}</h3>
            {"\n   "}
            <p className="q">
              {
                "Cheese is at the heart of our menu, with an incredible range of cheesy flavours that make every bite irresistible. Our signature innovation, "
              }
              <b>{"CHEESE SWEET CORN"}</b>
              {", brings a delicious twist to traditional sweet corn. Our "}
              <b>{"Signature Caramel Popcorn"}</b>
              {" is another house favourite: extra rich and extra crunchy."}
            </p>
          </div>
          {"\n "}
        </div>
        {"\n "}
        <h3 className="sub">{"But the excitement doesn’t stop there!"}</h3>
        {"\n "}
        <p className="lead" style={{ marginBottom: "6px" } as CSSProperties}>
          {"Our menu also features:"}
        </p>
        {"\n "}
        <div className="mgrid">
          <div className="card mc">
            <span className="mn" data-n="54" data-s="+">
              {"54+"}
            </span>
            <h3>{"Popcorn Varieties"}</h3>
            <p className="q">
              {"A world of exciting flavours for every popcorn lover."}
            </p>
          </div>
          <div className="card mc">
            <span className="mn" data-n="10" data-s="+">
              {"10+"}
            </span>
            <h3>{"Sweet Corn Varieties"}</h3>
            <p className="q">
              {
                "Delicious combinations with our special focus on cheese flavours."
              }
            </p>
          </div>
          <div className="card mc">
            <span className="mn" data-n="2" data-s=" + 1">
              {"2 + 1"}
            </span>
            <h3>{"Soft Serve"}</h3>
            <p className="q">
              {"Two flavours: vanilla and chocolate, plus a mix of both."}
            </p>
          </div>
          <div className="card mc">
            <span className="mn" data-n="10" data-s="+">
              {"10+"}
            </span>
            <h3>{"Hot Chocolate Options"}</h3>
            <p className="q">{"Rich, comforting chocolate experiences."}</p>
          </div>
        </div>
        {"\n "}
        <p
          className="q"
          style={{ marginTop: "30px", maxWidth: "760px" } as CSSProperties}
        >
          {
            "From crispy popcorn to creamy soft serve, cheesy sweet corn to rich hot chocolate, MADPOP brings a complete world of fun-filled flavours to every customer."
          }
        </p>
        {"\n "}
        <div className="vsn">
          <span className="orb" aria-hidden="true">
            {"✦"}
          </span>
          <p className="q">
            {"Our vision goes beyond Kerala. We are proudly moving towards "}
            <b>{"PAN-INDIA EXPANSION"}</b>
            {
              ", bringing our unique flavours, innovative products, and signature CHEESE SWEET CORN experience to customers across India."
            }
          </p>
        </div>
        {"\n "}
        <p className="q" style={{ maxWidth: "760px" } as CSSProperties}>
          {
            "MADPOP is not just about snacks. It’s about flavour, fun, innovation, and unforgettable experiences."
          }
        </p>
        {"\n "}
        <blockquote className="bq">
          <b>{"MADPOP"}</b>
          {
            " – Where Every Pop Has a Flavour, Every Bite Brings a Smile, and Every Visit Becomes a Celebration!"
          }
        </blockquote>
        {"\n "}
        <div className="slg">
          <span>{"POP DIFFERENT."}</span>{" "}
          <span className="o">{"TASTE MAD."}</span>
        </div>
        {"\n"}
      </div>
    </section>
  );
}
