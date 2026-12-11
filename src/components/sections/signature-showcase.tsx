import type { CSSProperties } from "react";
import Link from "next/link";
import { MadpopImage } from "@/components/madpop-image";

export function SignatureShowcase() {
  return (
    <section
      data-v="home"
      className="sig"
      id="signature"
      aria-labelledby="signature-title"
    >
      {"\n "}
      <div className="sig-run">
        <div className="sig-pin">
          <div className="w">
            {"\n  "}
            <div className="sig-heading">
              <h2 id="signature-title">{"The Signature"}</h2>
              <div className="sig-wayfinder" aria-hidden="true">
                <span>{"Scroll to explore"}</span>
                <i></i>
                <i></i>
              </div>
            </div>
            {"\n  "}
            <div className="sig-duo">
              {"\n   "}
              <article className="sig-flavour">
                <div className="sig-ph">
                  {"\n  "}
                  <MadpopImage
                    src="/images/caramel-popcorn-in-a-yellow-and-white-striped-tub.webp"
                    alt="Caramel popcorn in a yellow-and-white striped tub"
                    loading="eager"
                    style={
                      {
                        display: "block",
                        width: "100%",
                        height: "auto",
                        filter: "none",
                      } as CSSProperties
                    }
                  />
                  {"\n "}
                </div>
                <div className="sig-tx">
                  {"\n  "}
                  <h3 id="signature-caramel-title">{"Caramel Popcorn"}</h3>
                  {"\n  "}
                  <p className="lead">
                    {
                      "Fluffy popcorn coated in rich golden caramel. Extra crunchy, with caramel in every bite."
                    }
                  </p>
                  {"\n  "}
                  <Link className="pa3 sig-menu-link" href="/menu#popcorn">
                    <span>{"See all popcorn"}</span>{" "}
                    <b aria-hidden="true">{"→"}</b>
                  </Link>
                  {"\n "}
                </div>
              </article>
              {"\n   "}
              <article className="sig-flavour">
                <div className="sig-ph">
                  <MadpopImage
                    loading="eager"
                    alt="MADPOP signature cheese sweet corn cup"
                    src="/images/madpop-signature-cheese-sweet-corn-cup.webp"
                  />
                </div>
                <div className="sig-tx">
                  {"\n  "}
                  <h3>{"Cheese Sweet Corn"}</h3>
                  {"\n  "}
                  <p className="lead">
                    {
                      "Tender sweet corn tossed hot with melted cheese. Rich and creamy in every bite."
                    }
                  </p>
                  {"\n  "}
                  <Link className="pa3 sig-menu-link" href="/menu#sweet-corn">
                    <span>{"See all sweet corn"}</span>{" "}
                    <b aria-hidden="true">{"→"}</b>
                  </Link>
                  {"\n "}
                </div>
              </article>
              {"\n  "}
            </div>
            {"\n "}
          </div>
          {"\n "}
        </div>
      </div>
      {"\n"}
    </section>
  );
}
