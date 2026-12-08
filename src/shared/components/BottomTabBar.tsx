"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  isActivePath,
  NAV_ITEMS,
  NAV_LABEL,
} from "@/shared/constants/navigation";
import { cn } from "@/utils/common/cn";

export default function BottomTabBar() {
  const pathname = usePathname();

  return (
    <nav
      aria-label={NAV_LABEL}
      className="fixed bottom-0 left-1/2 z-40 -translate-x-1/2 px-3 pb-safe md:hidden"
    >
      <ul className="flex items-center gap-2.5 rounded-full bg-surface px-7.5 py-1 shadow-tabbar">
        {NAV_ITEMS.map(({ href, label, icon: Icon }) => {
          const isActive = isActivePath(pathname, href);
          return (
            <li key={href}>
              <Link
                href={href}
                aria-current={isActive ? "page" : undefined}
                className={cn(
                  "flex min-h-12 min-w-12.5 flex-col items-center justify-center gap-0.5 rounded-xl px-1 text-caption whitespace-nowrap transition-colors duration-200",
                  isActive ? "text-fg-primary" : "text-fg-disabled",
                )}
              >
                <Icon aria-hidden className="size-6" />
                {label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
