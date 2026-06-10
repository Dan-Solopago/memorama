import Link from "next/link";
import { AppShell } from "../components/layout/AppShell";
import { HeroSection } from "../components/home/HeroSection";
import { StatsRow } from "../components/home/StatsRow";
import { DecorativeBackground } from "../components/home/DecorativeBackground";
import { Icon } from "../components/ui/Icon";

export default function HomePage() {
  return (
    <AppShell>
      <div className="flex-grow flex flex-col items-center justify-center relative overflow-hidden px-container-padding py-section-margin">
        <DecorativeBackground />
        <HeroSection />
        <div className="flex flex-col items-center gap-6 z-10">
          <Link
            href="/game"
            className="group relative inline-flex items-center gap-3 px-12 py-5 bg-primary text-on-primary headline-md rounded-full shadow-lg hover:shadow-xl hover:scale-105 active:scale-95 transition-all duration-300 overflow-hidden"
          >
            <span className="relative z-10">Start Game</span>
            <Icon
              name="play_arrow"
              size={24}
              className="relative z-10 group-hover:translate-x-1 transition-transform"
            />
            <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity" aria-hidden="true" />
          </Link>
          <StatsRow />
        </div>
      </div>
    </AppShell>
  );
}
