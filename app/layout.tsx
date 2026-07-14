import type { Metadata } from "next"
import type { ReactNode } from "react"
import { DevTools } from "@/components/DevTools"
import "./globals.css"

export const metadata: Metadata = {
  title: "칠교 교구 제작실",
  description: "유치원 교사를 위한 칠교놀이 교구 제작 상호작용 시뮬레이션",
}

type RootLayoutProps = {
  readonly children: ReactNode
}

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="ko" suppressHydrationWarning>
      <body suppressHydrationWarning>
        <DevTools />
        {children}
      </body>
    </html>
  )
}
