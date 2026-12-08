"use client";

import { usePathname } from "next/navigation";
import NavMenu from "@/components/layout/NavMenu";

/** Supplies the current pathname to NavMenu. Rendered inside <Suspense>. */
export default function ActiveNavMenu() {
  const pathname = usePathname();
  return <NavMenu pathname={pathname} />;
}
