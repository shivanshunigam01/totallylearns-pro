import { Sparkles } from "lucide-react";
import { Link } from "@tanstack/react-router";

export function AnnouncementBar() {
  return (
    <div className="relative overflow-hidden bg-[#F7F4EE] text-foreground border-b border-[#E8E2D6]">
      <div className="absolute inset-0 opacity-40 bg-[linear-gradient(90deg,transparent,rgba(212,175,55,0.25),transparent)] bg-[length:200%_100%] animate-[shimmer_6s_linear_infinite]" />
      <div className="container-page relative flex items-center justify-center gap-2 py-2 text-center text-xs sm:text-sm">
        <Sparkles className="h-3.5 w-3.5 text-[oklch(0.55_0.12_85)] shrink-0" />
        <span className="truncate">
          Special welcome gift. Get <span className="font-bold text-[oklch(0.55_0.12_85)]">30% off</span> your first purchase with code{" "}
          <span className="font-mono font-bold tracking-wide">"TOTALLYLEARNS"</span>.
        </span>
        <Link to="/courses" className="hidden sm:inline underline decoration-gold underline-offset-2 font-medium text-[oklch(0.45_0.1_85)] hover:text-[oklch(0.55_0.12_85)] shrink-0">
          Find out more
        </Link>
      </div>
    </div>
  );
}
