"use client"

import type { ReactNode } from "react"
import {
  BottomCorners,
  LegalLinks,
  TopCorners,
  useColumnUnderCorners,
} from "@/components/corners"
import { cn } from "@/lib/utils"

export function TaskShell({
  title,
  description,
  actions,
  children,
  wide = false,
  lang = "en",
  showTitle = true,
  bottomCorners = true,
}: {
  title: string
  /** false keeps the title for screen readers only. */
  showTitle?: boolean
  /** false leaves the bottom corners out. */
  bottomCorners?: boolean
  description?: string
  actions?: ReactNode
  children: ReactNode
  wide?: boolean
  lang?: "en" | "zh-TW"
}) {
  const chinese = lang === "zh-TW"
  // Where the column clears the corners (a wide screen) all four stay fixed
  // and clear; where it runs under them the top ones sit on a solid band and
  // the bottom ones close the page.
  const under = useColumnUnderCorners()
  return (
    <div className="flex min-h-dvh flex-col">
      <a
        href="#task"
        className="fixed top-5 left-20 z-60 -translate-y-24 rounded-control bg-background px-3 py-2 text-body focus:translate-y-0"
      >
        {chinese ? "跳至主要內容" : "Skip to content"}
      </a>
      <TopCorners
        scrolls={under}
        trail={[{ label: "roll" }]}
        nav={
          actions && (
            <nav
              aria-label={chinese ? "任務操作" : "Task actions"}
              className="flex max-w-[calc(100vw-6.25rem)] items-center gap-4"
            >
              {actions}
            </nav>
          )
        }
      />
      <main
        id="task"
        tabIndex={-1}
        className={cn(
          "mx-auto w-full flex-1 px-(--gutter) outline-none",
          showTitle ? "pt-30" : "pt-20",
          bottomCorners ? "pb-25" : "pb-5",
          wide ? "max-w-6xl" : "max-w-xl lg:max-w-3xl 2xl:max-w-5xl"
        )}
      >
        <div className={showTitle ? "mb-10" : "sr-only"}>
          <h1 className="text-headline font-medium tracking-tight">{title}</h1>
          {description && (
            <p className="mt-3 text-body text-muted-foreground">
              {description}
            </p>
          )}
        </div>
        {children}
      </main>
      {bottomCorners && (
        <BottomCorners
          scrolls={under}
          links={
            <LegalLinks
              labels={chinese ? { privacy: "隱私", terms: "條款" } : undefined}
            />
          }
        />
      )}
    </div>
  )
}
