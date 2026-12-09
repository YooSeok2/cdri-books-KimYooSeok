import type { Metadata } from "next";
import { Suspense } from "react";
import WishlistView, { WishlistViewFallback } from "@/containers/WishlistView";
import Txt from "@/shared/components/Txt";

export const metadata: Metadata = {
  title: "내가 찜한 책",
};

export default function WishlistPage() {
  return (
    <>
      <Txt as="h1" typography="title-1">
        내가 찜한 책
      </Txt>
      <Suspense fallback={<WishlistViewFallback />}>
        <WishlistView />
      </Suspense>
    </>
  );
}
