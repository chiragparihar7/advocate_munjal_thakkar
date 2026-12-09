"use client";

import { usePathname } from "next/navigation";
import NavMenu from "@/components/layout/NavMenu";
import type { PracticeMenuGroup } from "@/data/practice-areas";

interface ActiveNavMenuProps {
  practiceMenu: PracticeMenuGroup[];
}

/** Supplies the current pathname to NavMenu. Rendered inside <Suspense>. */
export default function ActiveNavMenu({ practiceMenu }: ActiveNavMenuProps) {
  const pathname = usePathname();
  return <NavMenu pathname={pathname} practiceMenu={practiceMenu} />;
}
