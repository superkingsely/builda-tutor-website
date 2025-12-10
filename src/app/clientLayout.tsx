"use client";

import { usePathname } from "next/navigation";
import ProvidersI from "./provider";

export default function ClientLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  const isAuthPage =
    pathname.startsWith("/login") ||
    pathname.startsWith("/auth");

  // If login/auth page → return only children (no header/footer)
  if (isAuthPage) {
    return <>{children}</>;
  }

  // Otherwise → wrap with ProvidersI (contains header + footer)
  return <ProvidersI>{children}</ProvidersI>;
}
