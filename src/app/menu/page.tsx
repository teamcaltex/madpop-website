import { RevealHeading } from "@/components/reveal-heading";
import type { Metadata } from "next";
import { SiteFrame } from "@/components/site-frame";
import { CategoryTabs } from "@/components/menu/category-tabs";
import { ProductGrid } from "@/components/menu/product-card";
import { SoftServe } from "@/components/menu/soft-serve";
import products from "@/data/products.json";

const description =
  "Explore MADPOP popcorn, cheese sweet corn, soft serve and desserts. Enquire about sizes and prices on WhatsApp.";

export const metadata: Metadata = {
  title: "Menu",
  description,
  openGraph: {
    type: "website",
    siteName: "MADPOP",
    locale: "en_IN",
    title: "Menu | MADPOP Kozhikode",
    description,
  },
  twitter: {
    card: "summary",
    title: "Menu | MADPOP Kozhikode",
    description,
  },
};

export default function MenuPage() {
  return (
    <SiteFrame menu>
      <main className="dpg" id="detailspg">
        <div className="w">
          <div className="dtop">
            <span className="eb cond">✦ The details ✦</span>
            <RevealHeading
              as="h1"
              className="menu-title"
              text="Every flavour, in one place"
            />
            <p className="lead">
              Pick a tab and explore the flavours. Message us for sizes and
              prices.
            </p>
          </div>
          <CategoryTabs
            panels={[
              <div key="popcorn">
                <div className="ph2">
                  <h2 className="menu-category-title">Popcorn</h2>
                  <p className="script">
                    A taste of our 54+ flavours, in small and medium tubs. Ask
                    us for the full list.
                  </p>
                </div>
                <ProductGrid products={products.popcorn} />
              </div>,
              <div key="corn">
                <div className="ph2">
                  <h2 className="menu-category-title">Sweet Corn</h2>
                  <p className="script">
                    Ten flavours of tender corn, tossed hot and served in small
                    and medium cups.
                  </p>
                </div>
                <ProductGrid products={products.sweetCorn} />
              </div>,
              <SoftServe key="soft-serve" />,
              <div key="desserts">
                <h2 className="sr-only">Desserts &amp; Hot Chocolate</h2>
                <ProductGrid products={products.desserts} />
              </div>,
            ]}
          />
        </div>
      </main>
    </SiteFrame>
  );
}
