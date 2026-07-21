import { Link } from "@tanstack/react-router";

export function Logo({ className = "", size = 96 }: { className?: string; size?: number }) {
  const width = Math.round(size * 1.6);
  return (
    <Link to="/" className={`inline-flex shrink-0 items-center ${className}`} aria-label="TotallyLearns home">
      <picture>
        <source srcSet="/images/logo.webp" type="image/webp" />
        <img
          src="/images/logo.webp"
          alt="Totally Learns (TotallyLearns) — Growth Matters"
          width={width}
          height={size}
          style={{ height: size, width: "auto", maxWidth: "min(280px, 55vw)" }}
          className="object-contain object-left"
          loading="eager"
          fetchPriority="high"
          decoding="async"
        />
      </picture>
    </Link>
  );
}
