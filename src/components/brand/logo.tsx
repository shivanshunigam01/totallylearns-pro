import { Link } from "@tanstack/react-router";
import logo from "@/assets/totallylearns-logo.png";

export function Logo({ className = "", size = 96 }: { className?: string; size?: number }) {
  return (
    <Link to="/" className={`inline-flex shrink-0 items-center ${className}`} aria-label="TotallyLearns home">
      <img
        src={logo}
        alt="TotallyLearns — Growth Matters"
        width={Math.round(size * 1.6)}
        height={size}
        style={{ height: size, width: "auto", maxWidth: "min(280px, 55vw)" }}
        className="object-contain object-left"
        loading="eager"
        decoding="async"
      />
    </Link>
  );
}
