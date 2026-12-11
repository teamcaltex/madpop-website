import type { CSSProperties } from "react";

/** Server-rendered word spans match the original staggered heading reveal. */
export function RevealHeading({
  text,
  as: Tag = "h2",
  className = "",
}: {
  text: string;
  as?: "h1" | "h2" | "h3";
  className?: string;
}) {
  return (
    <Tag className={`${className} sp`.trim()}>
      {text.split(" ").map((word, index) => (
        <span key={`${index}-${word}`}>
          {index ? " " : ""}
          <span className="wd">
            <span style={{ "--wi": index } as CSSProperties}>{word}</span>
          </span>
        </span>
      ))}
    </Tag>
  );
}
