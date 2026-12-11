import type { CSSProperties } from "react";

export function FaqSection() {
  return (
    <section data-v="home" className="faqs">
      <div className="w">
        {"\n "}
        <span className="eb cond">{"FAQs"}</span>
        <h2 className="sp">
          <span className="wd">
            <span style={{ "--wi": "0" } as CSSProperties}>{"Frequently"}</span>
          </span>{" "}
          <span className="wd">
            <span style={{ "--wi": "1" } as CSSProperties}>{"asked"}</span>
          </span>{" "}
          <span className="wd">
            <span style={{ "--wi": "2" } as CSSProperties}>{"questions"}</span>
          </span>
        </h2>
        {"\n "}
        <details open>
          <summary>{"Is everything popped in house?"}</summary>
          <p>
            {
              "Yes. Every batch is popped, seasoned and packed in our own kitchen throughout the day."
            }
          </p>
        </details>
        {"\n "}
        <details>
          <summary>{"Can I order ahead?"}</summary>
          <p>
            {
              "Yes. Message us on WhatsApp and we’ll have it boxed and ready when you arrive."
            }
          </p>
        </details>
        {"\n "}
        <details>
          <summary>{"Do you have vegan options?"}</summary>
          <p>
            {
              "Several of our salted flavours can be made without butter. Just ask at the counter."
            }
          </p>
        </details>
        {"\n "}
        <details>
          <summary>{"Do you cater events?"}</summary>
          <p>
            {
              "We make party tubs and snack boxes for offices, weddings and parties. Get in touch a few days ahead."
            }
          </p>
        </details>
        {"\n"}
      </div>
    </section>
  );
}
