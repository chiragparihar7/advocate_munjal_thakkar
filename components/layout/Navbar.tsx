import { Suspense } from "react";
import ActiveNavMenu from "@/components/layout/ActiveNavMenu";
import Logo from "@/components/layout/Logo";
import NavMenu from "@/components/layout/NavMenu";

/**
 * Sticky site header. The pathname-aware menu is wrapped in <Suspense> as
 * required by Cache Components; the fallback renders the same menu
 * without an active-link state.
 */
export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-line/80 bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/85">
      <div className="container-site flex h-[var(--header-height)] items-center justify-between gap-8">
        <Logo />
        <Suspense fallback={<NavMenu pathname={null} />}>
          <ActiveNavMenu />
        </Suspense>
      </div>
    </header>
  );
}
