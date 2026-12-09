"use client";

import Link from "next/link";
import { useNavItems } from "@/hooks/useNavItems";
import { NAV_LABEL } from "@/shared/constants/navigation";
import { cn } from "@/utils/common/cn";

export default function BottomTabBar() {
  const navItems = useNavItems();

  return (
    <nav
      aria-label={NAV_LABEL}
      className="fixed bottom-0 left-1/2 z-40 -translate-x-1/2 px-3 pb-safe md:hidden"
    >
      <ul className="flex items-center gap-2.5 rounded-full bg-surface px-7.5 py-1 shadow-tabbar">
        {navItems.map(({ path, href, shortLabel, icon: Icon, isActive }) => {
          return (
            <li key={path}>
              <Link
                href={href}
                aria-current={isActive ? "page" : undefined}
                className={cn(
                  "flex min-h-12 min-w-12.5 touch-manipulation flex-col items-center justify-center gap-0.5 rounded-xl px-1 text-caption whitespace-nowrap transition duration-200 select-none active:scale-95 active:bg-line active:duration-0",
                  isActive ? "text-fg-primary" : "text-fg-tertiary",
                )}
              >
                <Icon aria-hidden className="size-6" />
                {shortLabel}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
