import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AIXLIFE | AI로 제품을 만드는 회사",
  description:
    "AIXLIFE는 AI 기술로 세상에 없던 제품을 직접 만듭니다. 기획부터 개발, 운영까지 AI-native 프로세스로 빠르고 정확하게.",
  openGraph: {
    title: "AIXLIFE | AI로 제품을 만드는 회사",
    description:
      "AI 기술로 세상에 없던 제품을 직접 만듭니다.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ko">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  );
}
