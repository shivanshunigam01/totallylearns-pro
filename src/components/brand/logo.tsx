import { Link } from "@tanstack/react-router";
import logo from "@/assets/totallylearns-logo.png";

export function Logo({ className = "", size = 96 }: { className?: string; size?: number }) {
  return (
    <Link to="/" className={`inline-flex shrink-0 items-center ${className}`}>
      <img
        src={logo}
        alt="TotallyLearns — Growth Matters"
        width={size}
        height={size}
        style={{ height: size, width: "auto" }}
        className="object-contain drop-shadow-[0_4px_12px_rgba(212,175,55,0.35)]"
        loading="eager"
      />
    </Link>
  );
}
