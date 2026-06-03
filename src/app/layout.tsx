import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "廖光煜 | 个人作品集",
  description:
    "白色杂志式的个人简历与作品集页面，适合风景园林背景的 AI 视觉与内容实践者。",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
