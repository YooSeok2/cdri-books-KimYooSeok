"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/utils/common/cn";

const NAV_ITEMS = [
  { href: "/search", label: "도서 검색" },
  { href: "/wishlist", label: "내가 찜한 책" },
] as const;

export default function Gnb() {
  const pathname = usePathname();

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
          aria-label="주요 메뉴"
          className="h-full md:absolute md:left-1/2 md:-translate-x-1/2"
        >
          <ul className="flex h-full gap-5 md:gap-12">
            {NAV_ITEMS.map(({ href, label }) => {
              const isActive = pathname.startsWith(href);
              return (
                <li key={href}>
                  <Link
                    href={href}
                    aria-current={isActive ? "page" : undefined}
                    className={cn(
                      "relative flex h-full items-center text-body-1 whitespace-nowrap text-fg-secondary transition-colors duration-200 hover:text-fg-primary",
                      isActive &&
                        "text-fg-primary after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:bg-primary",
                    )}
                  >
                    {label}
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
