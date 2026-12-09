import type { Metadata } from "next";
import "pretendard/dist/web/variable/pretendardvariable-dynamic-subset.css";
import "@/styles/globals.css";
import BottomTabBar from "@/shared/components/BottomTabBar";
import Gnb from "@/shared/components/Gnb";
import Providers from "./Providers";

const MAIN_CONTENT_ID = "main-content";

export const metadata: Metadata = {
  title: {
    default: "CERTICOS BOOKS",
    template: "%s | CERTICOS BOOKS",
  },
  description: "도서를 검색하고 마음에 드는 책을 찜해두세요.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ko">
      <body>
        <a
          href={`#${MAIN_CONTENT_ID}`}
          className="sr-only rounded-lg bg-fg-primary px-4 py-2 text-body-2 text-white focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50"
        >
          본문 바로가기
        </a>
        <Gnb />
        <Providers>
          <main
            id={MAIN_CONTENT_ID}
            tabIndex={-1}
            className="mx-auto w-full max-w-content px-4 pt-6 pb-32 outline-none md:px-6 md:pt-20 md:pb-20"
          >
            {children}
          </main>
        </Providers>
        <BottomTabBar />
      </body>
    </html>
  );
}
