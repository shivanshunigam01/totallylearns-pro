import type { ImgHTMLAttributes } from "react";

type Props = ImgHTMLAttributes<HTMLImageElement> & {
  src: string;
  alt: string;
  /** Prefer WebP when the path ends with .jpg/.png */
  preferWebp?: boolean;
};

function toWebp(src: string) {
  if (src.startsWith("http") || src.endsWith(".webp") || src.endsWith(".svg")) return null;
  return src.replace(/\.(jpe?g|png)$/i, ".webp");
}

/** Image with width/height-friendly attrs, lazy by default, optional WebP. */
export function OptimizedImage({
  src,
  alt,
  preferWebp = true,
  loading = "lazy",
  decoding = "async",
  className,
  ...rest
}: Props) {
  const webp = preferWebp ? toWebp(src) : null;

  if (webp) {
    return (
      <picture>
        <source srcSet={webp} type="image/webp" />
        <img src={src} alt={alt} loading={loading} decoding={decoding} className={className} {...rest} />
      </picture>
    );
  }

  return <img src={src} alt={alt} loading={loading} decoding={decoding} className={className} {...rest} />;
}
