import type { CSSProperties } from "react";
import Link from "next/link";
import { MadpopImage } from "@/components/madpop-image";

export function CategoriesSection() {
  return (
    <section data-v="home" id="items">
      <div className="w">
        {"\n "}
        <span className="eb cond">{"Our items"}</span>
        {"\n "}
        <h2 className="sp">
          <span className="wd">
            <span style={{ "--wi": "0" } as CSSProperties}>{"Pick"}</span>
          </span>{" "}
          <span className="wd">
            <span style={{ "--wi": "1" } as CSSProperties}>{"your"}</span>
          </span>{" "}
          <span className="wd">
            <span style={{ "--wi": "2" } as CSSProperties}>{"pop"}</span>
          </span>
        </h2>
        {"\n "}
        <p className="lead">
          {"Four worlds of flavour. Tap any item to see every flavour inside."}
        </p>
        {"\n "}
        <div className="itg">
          <Link
            className="card it"
            style={{ "--i": "0" } as CSSProperties}
            href="/menu#popcorn"
          >
            <div className="im3">
              <MadpopImage
                className="ph"
                loading="lazy"
                alt="Chocolate caramel popcorn tub at MADPOP Kozhikode"
                src="/images/chocolate-caramel-popcorn-tub-at-madpop-kozhikode.webp"
              />
            </div>
            <h3>{"Popcorn"}</h3>
            <span className="cn cond">{"54+ varieties"}</span>
            <span className="go cond">
              {"Explore "}
              <b>{"→"}</b>
            </span>
          </Link>
          <Link
            className="card it"
            style={{ "--i": "1" } as CSSProperties}
            href="/menu#sweet-corn"
          >
            <div className="im3">
              <MadpopImage
                className="ph"
                loading="lazy"
                alt="Cheese sweet corn cup at MADPOP"
                src="/images/cheese-sweet-corn.webp"
              />
            </div>
            <h3>{"Sweet Corn"}</h3>
            <span className="cn cond">{"10+ varieties"}</span>
            <span className="go cond">
              {"Explore "}
              <b>{"→"}</b>
            </span>
          </Link>
          <Link
            className="card it"
            style={{ "--i": "2" } as CSSProperties}
            href="/menu#soft-serve"
          >
            <div className="im3">
              <MadpopImage
                className="ph"
                loading="lazy"
                id="im-soft"
                alt="Soft serve with caramel popcorn at MADPOP"
                src="/images/soft-serve-mix.webp"
              />
            </div>
            <h3>{"Soft Serve"}</h3>
            <span className="cn cond">{"2 flavours · 1 mix"}</span>
            <span className="go cond">
              {"Explore "}
              <b>{"→"}</b>
            </span>
          </Link>
          <Link
            className="card it"
            style={{ "--i": "3" } as CSSProperties}
            href="/menu#desserts"
          >
            <div className="im3">
              <MadpopImage
                className="ph"
                loading="lazy"
                id="im-hotchoc"
                alt="Hot chocolate with marshmallows at MADPOP"
                src="/images/hot-chocolate-with-marshmallows-at-madpop.webp"
              />
            </div>
            <h3>{"Hot Chocolate"}</h3>
            <span className="cn cond">{"& desserts"}</span>
            <span className="go cond">
              {"Peek inside "}
              <b>{"→"}</b>
            </span>
          </Link>
        </div>
        {"\n "}
        <div className="popall">
          <Link className="pa3" href="/menu#popcorn">
            {"Pop open every flavour "}
            <b>{"→"}</b>
          </Link>
        </div>
        {"\n"}
      </div>
    </section>
  );
}
