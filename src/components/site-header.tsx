import type { CSSProperties } from "react";
import Link from "next/link";
import { MadpopImage } from "@/components/madpop-image";
import { HeaderController } from "./header-controller";

export function SiteHeader() {
  return (
    <HeaderController
      logo={
        <Link className="logo" href="/" aria-label="MADPOP home">
          <MadpopImage src="/images/brand-logo.webp" alt="" />
          <span className="reg-mark" aria-hidden="true"></span>
        </Link>
      }
      navigation={
        <nav className="cond" id="site-navigation" data-lenis-prevent="">
          <span
            className="mk"
            aria-hidden="true"
            style={
              {
                left: "36%",
                width: "15px",
                height: "15px",
                animationDuration: "11s",
                animationDelay: "-11s",
              } as CSSProperties
            }
          ></span>
          <span
            className="mk"
            aria-hidden="true"
            style={
              {
                left: "95%",
                width: "8px",
                height: "8px",
                animationDuration: "10s",
                animationDelay: "-10s",
              } as CSSProperties
            }
          ></span>
          <span
            className="mk"
            aria-hidden="true"
            style={
              {
                left: "58%",
                width: "15px",
                height: "15px",
                animationDuration: "9s",
                animationDelay: "-9s",
              } as CSSProperties
            }
          ></span>
          <span
            className="mk"
            aria-hidden="true"
            style={
              {
                left: "21%",
                width: "8px",
                height: "8px",
                animationDuration: "8s",
                animationDelay: "-8s",
              } as CSSProperties
            }
          ></span>
          <span
            className="mk"
            aria-hidden="true"
            style={
              {
                left: "80%",
                width: "15px",
                height: "15px",
                animationDuration: "7s",
                animationDelay: "-7s",
              } as CSSProperties
            }
          ></span>
          <span
            className="mk"
            aria-hidden="true"
            style={
              {
                left: "43%",
                width: "8px",
                height: "8px",
                animationDuration: "13s",
                animationDelay: "-6s",
              } as CSSProperties
            }
          ></span>
          <span
            className="mk"
            aria-hidden="true"
            style={
              {
                left: "6%",
                width: "15px",
                height: "15px",
                animationDuration: "12s",
                animationDelay: "-5s",
              } as CSSProperties
            }
          ></span>
          <span
            className="mk"
            aria-hidden="true"
            style={
              {
                left: "65%",
                width: "8px",
                height: "8px",
                animationDuration: "11s",
                animationDelay: "-4s",
              } as CSSProperties
            }
          ></span>
          <span
            className="mk"
            aria-hidden="true"
            style={
              {
                left: "28%",
                width: "15px",
                height: "15px",
                animationDuration: "10s",
                animationDelay: "-3s",
              } as CSSProperties
            }
          ></span>
          <span
            className="mk"
            aria-hidden="true"
            style={
              {
                left: "87%",
                width: "8px",
                height: "8px",
                animationDuration: "9s",
                animationDelay: "-2s",
              } as CSSProperties
            }
          ></span>
          <span
            className="mk"
            aria-hidden="true"
            style={
              {
                left: "50%",
                width: "15px",
                height: "15px",
                animationDuration: "8s",
                animationDelay: "-1s",
              } as CSSProperties
            }
          ></span>
          <span
            className="mk"
            aria-hidden="true"
            style={
              {
                left: "13%",
                width: "8px",
                height: "8px",
                animationDuration: "7s",
                animationDelay: "-0s",
              } as CSSProperties
            }
          ></span>
          <div className="mwm" aria-hidden="true">
            {"MADPOP"}
          </div>
          <Link
            href="/"
            className="ml"
            style={{ "--n": "0" } as CSSProperties}
            aria-label="Home"
          >
            <em className="nn">{"01"}</em>
            <span className="mt">
              <span>{"Home"}</span>
            </span>
            <i className="ar" aria-hidden="true">
              {"→"}
            </i>
          </Link>
          <Link
            href="/#items"
            className="ml"
            style={{ "--n": "1" } as CSSProperties}
            aria-label="Items"
          >
            <em className="nn">{"02"}</em>
            <span className="mt">
              <span>{"Items"}</span>
            </span>
            <i className="ar" aria-hidden="true">
              {"→"}
            </i>
          </Link>
          <Link
            href="/menu#popcorn"
            className="ml"
            style={{ "--n": "2" } as CSSProperties}
            aria-label="Details"
          >
            <em className="nn">{"03"}</em>
            <span className="mt">
              <span>{"Details"}</span>
            </span>
            <i className="ar" aria-hidden="true">
              {"→"}
            </i>
          </Link>
          <Link
            href="/#aboutmp"
            className="ml"
            style={{ "--n": "3" } as CSSProperties}
            aria-label="About"
          >
            <em className="nn">{"04"}</em>
            <span className="mt">
              <span>{"About"}</span>
            </span>
            <i className="ar" aria-hidden="true">
              {"→"}
            </i>
          </Link>
          <Link
            href="/#visit"
            className="ml"
            style={{ "--n": "4" } as CSSProperties}
            aria-label="Contact"
          >
            <em className="nn">{"05"}</em>
            <span className="mt">
              <span>{"Contact"}</span>
            </span>
            <i className="ar" aria-hidden="true">
              {"→"}
            </i>
          </Link>
          <span className="dh mf" style={{ "--n": "0" } as CSSProperties}>
            {"Open every day · 10 AM – 10 PM"}
          </span>
          <a
            className="igm mf"
            target="_blank"
            rel="noopener noreferrer"
            href="https://www.instagram.com/madpop_llp/"
            style={{ "--n": "1" } as CSSProperties}
            data-tip="@madpop_llp on Instagram"
          >
            <svg
              viewBox="0 0 24 24"
              width="18"
              height="18"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              style={
                { verticalAlign: "-3px", marginRight: "8px" } as CSSProperties
              }
            >
              <rect x="3" y="3" width="18" height="18" rx="5"></rect>
              <circle cx="12" cy="12" r="4"></circle>
              <circle cx="17.2" cy="6.8" r=".6" fill="currentColor"></circle>
            </svg>
            {"@madpop_llp"}
          </a>
          <a
            className="mcta mf"
            style={{ "--n": "2" } as CSSProperties}
            href="https://wa.me/919995404043?text=Hi%20MADPOP%2C%20I%27d%20like%20to%20make%20an%20enquiry."
            target="_blank"
            rel="noopener noreferrer"
            data-tip="Chat on WhatsApp · +91 99954 04043"
          >
            <svg
              viewBox="0 0 24 24"
              width="18"
              height="18"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M4 5h16v11H9l-5 4z"></path>
            </svg>
            {"Enquire on WhatsApp"}
          </a>
          <div className="mmq" aria-hidden="true">
            <div>
              <span>{"Fresh"}</span>
              <span>{"✦"}</span>
              <span>{"Crunchy"}</span>
              <span>{"✦"}</span>
              <span>{"Buttery"}</span>
              <span>{"✦"}</span>
              <span>{"Cheesy"}</span>
              <span>{"✦"}</span>
              <span>{"Mad"}</span>
              <span>{"✦"}</span>
              <span>{"Fresh"}</span>
              <span>{"✦"}</span>
              <span>{"Crunchy"}</span>
              <span>{"✦"}</span>
              <span>{"Buttery"}</span>
              <span>{"✦"}</span>
              <span>{"Cheesy"}</span>
              <span>{"✦"}</span>
              <span>{"Mad"}</span>
              <span>{"✦"}</span>
              <span>{"Fresh"}</span>
              <span>{"✦"}</span>
              <span>{"Crunchy"}</span>
              <span>{"✦"}</span>
              <span>{"Buttery"}</span>
              <span>{"✦"}</span>
              <span>{"Cheesy"}</span>
              <span>{"✦"}</span>
              <span>{"Mad"}</span>
              <span>{"✦"}</span>
              <span>{"Fresh"}</span>
              <span>{"✦"}</span>
              <span>{"Crunchy"}</span>
              <span>{"✦"}</span>
              <span>{"Buttery"}</span>
              <span>{"✦"}</span>
              <span>{"Cheesy"}</span>
              <span>{"✦"}</span>
              <span>{"Mad"}</span>
              <span>{"✦"}</span>
            </div>
          </div>
        </nav>
      }
      contact={
        <a
          className="pill cond hdr-cta"
          href="https://wa.me/919995404043"
          target="_blank"
          rel="noopener noreferrer"
          data-tip="Chat on WhatsApp · +91 99954 04043"
        >
          {"WhatsApp us"}
        </a>
      }
    />
  );
}
