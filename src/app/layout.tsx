import type { Metadata } from "next";
import "pretendard/dist/web/variable/pretendardvariable-dynamic-subset.css";
import "@/styles/globals.css";
import Providers from "./Providers";

export const metadata: Metadata = {
  title: "CERTICOS BOOKS",
  description: "도서를 검색하고 마음에 드는 책을 찜해두세요.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ko">
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
