import type { ReactNode } from "react";
import { SiteHeader } from "./site-header";
import { SiteFooter } from "./sections/site-footer";
import { Intro } from "./sections/intro";
import { Marquee } from "./sections/marquee";
import { MobileContactBar } from "./sections/mobile-contact-bar";
import { MotionController } from "./motion-controller";
import structuredData from "@/data/structured-data.json";

export function SiteFrame({
  children,
  menu = false,
}: {
  children: ReactNode;
  menu?: boolean;
}) {
  return (
    <div
      className="madpop-site"
      data-view={menu ? "details" : "home"}
      data-menu-page={menu ? "" : undefined}
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
        }}
      />
      <div id="bar" aria-hidden="true" />
      <div id="cur" aria-hidden="true" />
      <Intro />
      <SiteHeader />
      {children}
      <Marquee />
      <SiteFooter />
      <MobileContactBar />
      <MotionController menu={menu} />
    </div>
  );
}
