import ArchitecturalFacade from "@/components/home/illustrations/ArchitecturalFacade";
import type { ArticleIllustration } from "@/data/articles";
import { cn } from "@/lib/cn";

const GOLD = "#C8A468";

function DocumentMotif() {
  return (
    <g stroke={GOLD} strokeLinejoin="round" fill="none">
      <rect x="300" y="92" width="210" height="270" strokeOpacity="0.35" transform="rotate(-6 405 227)" />
      <rect x="290" y="88" width="210" height="270" strokeOpacity="0.9" strokeWidth="1.25" fill="#142B43" />
      <g strokeOpacity="0.45">
        <line x1="318" y1="128" x2="440" y2="128" />
        {[160, 180, 200, 220, 240, 260, 280].map((y, i) => (
          <line key={y} x1="318" y1={y} x2={i % 3 === 2 ? 420 : 472} y2={y} />
        ))}
      </g>
      <circle cx="455" cy="318" r="30" strokeOpacity="0.9" strokeWidth="1.25" />
      <circle cx="455" cy="318" r="21" strokeOpacity="0.5" />
      <path d="M440 344 L432 384 L448 374 L455 390 L462 374 L478 384 L470 344" strokeOpacity="0.7" />
    </g>
  );
}

function NoticeMotif() {
  return (
    <g stroke={GOLD} strokeLinejoin="round" fill="none">
      <rect x="330" y="96" width="170" height="200" strokeOpacity="0.85" strokeWidth="1.25" />
      <g strokeOpacity="0.45">
        {[130, 150, 170, 190, 210].map((y, i) => (
          <line key={y} x1="352" y1={y} x2={i === 4 ? 430 : 478} y2={y} />
        ))}
      </g>
      <path d="M290 210 H540 V370 H290 Z" fill="#142B43" strokeOpacity="0.95" strokeWidth="1.25" />
      <path d="M290 210 L415 300 L540 210" strokeOpacity="0.8" />
      <path d="M290 370 L380 290 M540 370 L450 290" strokeOpacity="0.4" />
      <circle cx="585" cy="150" r="42" strokeOpacity="0.5" strokeDasharray="3 5" />
      <circle cx="585" cy="150" r="30" strokeOpacity="0.35" />
      <path d="M560 150 H610" strokeOpacity="0.4" />
    </g>
  );
}

function ScalesMotif() {
  return (
    <g stroke={GOLD} strokeLinejoin="round" strokeLinecap="round" fill="none">
      <line x1="400" y1="96" x2="400" y2="360" strokeOpacity="0.9" strokeWidth="1.25" />
      <circle cx="400" cy="90" r="8" strokeOpacity="0.9" />
      <line x1="270" y1="130" x2="530" y2="130" strokeOpacity="0.9" strokeWidth="1.25" />
      <path d="M270 130 L232 240 M270 130 L308 240" strokeOpacity="0.55" />
      <path d="M530 130 L492 240 M530 130 L568 240" strokeOpacity="0.55" />
      <path d="M222 240 Q270 280 318 240 Z" strokeOpacity="0.9" strokeWidth="1.25" />
      <path d="M482 240 Q530 280 578 240 Z" strokeOpacity="0.9" strokeWidth="1.25" />
      <path d="M350 360 H450 L430 340 H370 Z" strokeOpacity="0.9" strokeWidth="1.25" />
      <line x1="320" y1="372" x2="480" y2="372" strokeOpacity="0.5" />
    </g>
  );
}

interface ArticleArtworkProps {
  illustration: ArticleIllustration;
  className?: string;
}

/** Original, decorative line artwork for an article (no stock imagery). */
export default function ArticleArtwork({ illustration, className }: ArticleArtworkProps) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "relative overflow-hidden bg-[radial-gradient(110%_90%_at_50%_0%,#203D59_0%,#142B43_60%,#0E2033_100%)]",
        className,
      )}
    >
      {illustration === "courthouse" ? (
        <ArchitecturalFacade className="absolute inset-0 h-full w-full" />
      ) : (
        <svg viewBox="0 0 800 450" preserveAspectRatio="xMidYMid meet" className="absolute inset-0 h-full w-full" focusable="false">
          <g stroke="#FFFFFF" strokeOpacity="0.045">
            {Array.from({ length: 14 }, (_, i) => (
              <line key={`v${i}`} x1={i * 60} y1="0" x2={i * 60} y2="450" />
            ))}
            {Array.from({ length: 8 }, (_, i) => (
              <line key={`h${i}`} x1="0" y1={i * 60} x2="800" y2={i * 60} />
            ))}
          </g>
          <circle cx="400" cy="225" r="190" fill="none" stroke={GOLD} strokeOpacity="0.12" />
          {illustration === "document" ? <DocumentMotif /> : null}
          {illustration === "notice" ? <NoticeMotif /> : null}
          {illustration === "scales" ? <ScalesMotif /> : null}
        </svg>
      )}
      <span className="absolute left-4 top-4 h-7 w-7 border-l border-t border-gold-light/60" />
      <span className="absolute bottom-4 right-4 h-7 w-7 border-b border-r border-gold-light/60" />
    </div>
  );
}
