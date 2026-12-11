import { MadpopImage } from "@/components/madpop-image";

export type Product = {
  id: string;
  name: string;
  description: string | null;
  image: string;
  alt: string;
  enquiry: string;
  enquiryLabel: string;
};

export function ProductCard({ product }: { product: Product }) {
  return (
    <div className="card pc">
      <div className="pc-face">
        <div className="pc-ph">
          <MadpopImage
            className="ph"
            src={product.image}
            alt={product.alt}
            data-photo-cutout={product.id}
            sizes="(max-width: 820px) 32vw, 20vw"
          />
        </div>
        <h3>{product.name}</h3>
        {product.description ? <p>{product.description}</p> : null}
        <i className="pc-ln" />
        <a
          className="pc-btn"
          target="_blank"
          rel="noopener noreferrer"
          href={product.enquiry}
          aria-label={product.enquiryLabel}
          data-tip="Chat on WhatsApp · +91 99954 04043"
        >
          <svg
            viewBox="0 0 24 24"
            width="24"
            height="24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M4 5h16v11H9l-5 4z" />
            <path d="M8.5 10h7M8.5 13h4" />
          </svg>
        </a>
      </div>
    </div>
  );
}

export function ProductGrid({ products }: { products: Product[] }) {
  return (
    <div className="g3">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
