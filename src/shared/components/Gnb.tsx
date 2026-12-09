"use client";

import Image from "next/image";
import Link from "next/link";
import { useNavItems } from "@/hooks/useNavItems";
import { NAV_LABEL } from "@/shared/constants/navigation";
import { cn } from "@/utils/common/cn";

export default function Gnb() {
  const navItems = useNavItems();

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-surface">
      <div className="relative mx-auto flex h-14 max-w-content items-center justify-between px-4 md:h-18 md:px-6">
        <Link href="/search" className="shrink-0">
          <Image
            src="/images/certicos-logo.png"
            alt="CERTICOS BOOKS"
            width={303}
            height={96}
            loading="eager"
            className="h-7 w-auto md:h-8"
          />
        </Link>
        <nav
          aria-label={NAV_LABEL}
          className="absolute left-1/2 hidden h-full -translate-x-1/2 md:block"
        >
          <ul className="flex h-full gap-12">
            {navItems.map(({ path, href, label, isActive }) => {
              return (
                <li key={path}>
                  <Link
                    href={href}
                    aria-current={isActive ? "page" : undefined}
                    className={cn(
                      "group relative flex h-full touch-manipulation items-center text-body-1 whitespace-nowrap text-fg-secondary transition-colors duration-200 select-none hover:text-fg-primary",
                      isActive &&
                        "text-fg-primary after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:bg-primary",
                    )}
                  >
                    <span className="-mx-3 rounded-lg px-3 py-1.5 transition duration-200 group-active:scale-95 group-active:bg-line group-active:duration-0">
                      {label}
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </header>
  );
}
