import { Suspense } from "react";
import ActiveNavMenu from "@/components/layout/ActiveNavMenu";
import HeaderShell from "@/components/layout/HeaderShell";
import Logo from "@/components/layout/Logo";
import NavMenu from "@/components/layout/NavMenu";
import { getPracticeMenu } from "@/data/practice-areas";

/**
 * Sticky site header. Practice-area menu data is prepared on the server and
 * passed to the client menu as a small serialisable structure. The
 * pathname-aware menu is wrapped in <Suspense> as required by Cache
 * Components; the fallback renders the same menu without active states.
 */
export default function Navbar() {
  const practiceMenu = getPracticeMenu();

  return (
    <HeaderShell>
      <div className="container-site flex h-[var(--header-height)] items-center justify-between gap-8">
        <Logo />
        <Suspense fallback={<NavMenu pathname={null} practiceMenu={practiceMenu} />}>
          <ActiveNavMenu practiceMenu={practiceMenu} />
        </Suspense>
      </div>
    </HeaderShell>
  );
}
