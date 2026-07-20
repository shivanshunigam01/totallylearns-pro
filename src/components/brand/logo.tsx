import { Link } from "@tanstack/react-router";
import logo from "@/assets/totallylearns-logo.png";

export function Logo({ className = "", size = 40 }: { className?: string; size?: number }) {
  return (
    <Link to="/" className={`flex items-center gap-2 ${className}`}>
      <img
        src={logo}
        alt="TotallyLearns"
        width={size}
        height={size}
        className="h-10 w-auto object-contain drop-shadow-[0_4px_12px_rgba(212,175,55,0.35)]"
        loading="eager"
      />
      <span className="hidden sm:flex flex-col leading-none">
        <span className="font-display font-black tracking-tight text-[15px] bg-gradient-to-r from-slate-500 via-slate-700 to-slate-900 dark:from-slate-200 dark:via-slate-100 dark:to-white bg-clip-text text-transparent">
          TOTALLY<span className="text-gradient-gold">LEARNS</span>
        </span>
        <span className="mt-0.5 text-[9px] font-medium tracking-[0.24em] text-gold uppercase">
          Growth Matters
        </span>
      </span>
    </Link>
  );
}
