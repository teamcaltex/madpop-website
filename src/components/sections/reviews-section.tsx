import type { CSSProperties } from "react";
import { ReviewsCarousel } from "@/components/reviews-carousel";
import reviews from "@/data/reviews.json";

export function ReviewsSection() {
  return (
    <section
      data-v="home"
      id="reviews"
      style={{ paddingTop: "0" } as CSSProperties}
    >
      <div className="w">
        {"\n "}
        <span className="eb cond">{"Loved by our neighbours"}</span>
        {"\n "}
        <h2 className="sp">
          <span className="wd">
            <span style={{ "--wi": "0" } as CSSProperties}>{"Happy"}</span>
          </span>{" "}
          <span className="wd">
            <span style={{ "--wi": "1" } as CSSProperties}>{"poppers,"}</span>
          </span>{" "}
          <span className="wd">
            <span style={{ "--wi": "2" } as CSSProperties}>{"in"}</span>
          </span>{" "}
          <span className="wd">
            <span style={{ "--wi": "3" } as CSSProperties}>{"their"}</span>
          </span>{" "}
          <span className="wd">
            <span style={{ "--wi": "4" } as CSSProperties}>{"words"}</span>
          </span>
        </h2>
        {"\n "}
        <div className="rate">
          <b className="big">{"4.9"}</b>
          <div>
            <div className="st" aria-hidden="true">
              {"★★★★★"}
            </div>
            <small className="cond">
              <a
                href="https://www.google.com/maps/place/madpop/data=!4m2!3m1!1s0x3ba65915d6347787:0xbe4e5cca6d63f18a?hl=en"
                target="_blank"
                rel="noopener noreferrer"
              >
                {"12 Google reviews"}
              </a>
            </small>
          </div>
        </div>
        {"\n "}
        <ReviewsCarousel reviews={reviews} />
        {"\n "}
        {"\n "}
        <p className="rvlink">
          <a
            href="https://www.google.com/maps/place/madpop/data=!4m2!3m1!1s0x3ba65915d6347787:0xbe4e5cca6d63f18a?hl=en"
            target="_blank"
            rel="noopener noreferrer"
          >
            {"Read all 12 reviews on Google "}
            <b>{"→"}</b>
          </a>
        </p>
        {"\n"}
      </div>
    </section>
  );
}
