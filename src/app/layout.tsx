import type { Metadata } from "next";
import "pretendard/dist/web/variable/pretendardvariable-dynamic-subset.css";
import "@/styles/globals.css";
import BottomTabBar from "@/shared/components/BottomTabBar";
import Gnb from "@/shared/components/Gnb";
import Providers from "./Providers";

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
        <Gnb />
        <Providers>
          <main className="mx-auto w-full max-w-content px-4 pt-6 pb-32 md:px-6 md:pt-20 md:pb-20">
            {children}
          </main>
        </Providers>
        <BottomTabBar />
      </body>
    </html>
  );
}
