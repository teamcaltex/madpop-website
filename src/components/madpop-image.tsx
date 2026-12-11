import Image, { type ImageProps } from "next/image";
import assets from "@/data/image-assets.json";

const dimensions = new Map(assets.map((asset) => [asset.src, asset]));

type MadpopImageProps = Omit<ImageProps, "width" | "height">;

/** Original artwork and mask geometry, with responsive Next.js delivery. */
export function MadpopImage({ src, alt, sizes, ...props }: MadpopImageProps) {
  const asset = typeof src === "string" ? dimensions.get(src) : undefined;
  const hero = props.className === "pop";
  const naturalHeight = hero || props.className === "tk-img";
  const logo = asset?.width === 270 && asset?.height === 240;
  return (
    <Image
      {...props}
      src={src}
      alt={alt}
      width={asset?.width}
      height={asset?.height}
      sizes={
        sizes ??
        (logo
          ? "(max-width: 820px) 48px, 84px"
          : hero
            ? "(max-width: 820px) 74vw, 24vw"
            : "(max-width: 820px) 45vw, 33vw")
      }
      loading={hero || logo ? "eager" : (props.loading ?? "lazy")}
      fetchPriority={hero ? "high" : props.fetchPriority}
      quality={90}
      style={
        naturalHeight || logo
          ? {
              ...(naturalHeight ? { height: "auto" } : {}),
              aspectRatio: asset
                ? `${asset.width} / ${asset.height}`
                : undefined,
              ...props.style,
            }
          : props.style
      }
    />
  );
}
