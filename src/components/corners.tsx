import {
  type At,
  CornerMenu,
  CornerScope,
  CornerTip,
  useColumnUnderCorners,
} from "./corner-tip"
import { ZyxMark } from "./zyx-mark"

import { cn } from "../lib/utils"

export { CornerTip, useColumnUnderCorners }

/*
 * The frame every zyx.tw site shares: the logo top left, the page nav top
 * right, secondary links bottom left and the copyright bottom right. Each
 * corner is fixed one gutter (`--gutter`: 20px on a phone, 32px from lg up)
 * in from the viewport's corner, or from the screen's
 * when the site wears the TV frame (`tv` on <html>). All corners use
 * text-body (16px on 24px lines). An item in a corner
 * can carry a tip (`CornerTip`), which opens toward the page.
 *
 * Where the page's column clears the corners (a wide screen), they are clear
 * fixed overlays and the page scrolls under them. Where the column runs
 * under them (`scrolls`, from useColumnUnderCorners), the top corners stay fixed, so the
 * mark and the nav are one tap away anywhere on the page, over a solid band
 * of the background that keeps them readable as text passes under them. The
 * bottom corners become the page's last line instead: Safari 26 on iPhone
 * draws the page on under its floating toolbar, so a fixed layer at the
 * bottom of scrolling content shows a seam there.
 */

const AT: Record<At, string> = {
  "top-left": "corner-top corner-left",
  "top-right": "corner-top corner-right",
  "bottom-left": "corner-bottom corner-left",
  "bottom-right": "corner-right corner-bottom",
}

/**
 * Text links in a corner: uppercase like a terminal menu, muted, lit on hover
 * and for the current page. The hit area reaches 8 px past the text on either
 * side and stays 24 px tall for both header and footer text, centered on the
 * text line.
 */
export const cornerLink =
  "[font-variant-ligatures:none] relative uppercase text-muted-foreground outline-offset-4 transition-colors after:absolute after:-inset-x-2 after:top-1/2 after:h-6 after:-translate-y-1/2 hover:text-foreground focus-visible:outline-2 aria-[current=page]:text-foreground"

/**
 * A nav label in brackets, as in a terminal menu: the brackets show on the
 * current page only. They hang outside the label, so the label's own text
 * lines up with the corner's edge and nothing shifts on navigation; a nav of
 * these takes `gap-7`, room for a bracket on either side of the gap.
 */
export function CornerLabel({
  current = false,
  children,
}: {
  current?: boolean
  children: React.ReactNode
}) {
  const bracket = current ? undefined : "invisible"
  return (
    <span className="relative">
      <span aria-hidden="true" className={cn("absolute right-full", bracket)}>
        [
      </span>
      {children}
      <span aria-hidden="true" className={cn("absolute left-full", bracket)}>
        ]
      </span>
    </span>
  )
}

/**
 * Privacy and Terms, which every zyx.tw site shares at www.zyx.tw. They lead
 * the bottom left corner; the labels follow the site's
 * language.
 */
export function LegalLinks({
  labels = { privacy: "Privacy", terms: "Terms" },
}: {
  labels?: { privacy: string; terms: string }
}) {
  return (
    <>
      <a href="https://www.zyx.tw/privacy" className={cornerLink}>
        {labels.privacy}
      </a>
      <a href="https://www.zyx.tw/terms" className={cornerLink}>
        {labels.terms}
      </a>
    </>
  )
}

/** One corner of the viewport. A page can fill one the layout leaves empty. */
export function Corner({
  at,
  className,
  ...props
}: React.ComponentProps<"div"> & { at: At }) {
  return (
    <CornerScope at={at}>
      <div
        className={cn(
          "fixed z-50 flex items-center gap-4 text-body text-foreground",
          AT[at],
          className
        )}
        {...props}
      />
    </CornerScope>
  )
}

/*
 * `className` goes on each corner rather than on the <header> or
 * <footer> around them: an entrance animation there would leave a transform
 * on the wrapper, and a transformed ancestor becomes the box that fixed
 * elements are placed in, which pulls the corners off the viewport's.
 */

/** One step of the path to the current page; the last one has no `href`. */
export type Crumb = { label: string; href?: string }

/**
 * The path from the mark to the current page, as a shell prints one:
 * `/ WORKS / AINTERN`. Every step but the last is a link. On a phone only
 * the last step shows, and it truncates rather than reach the page nav; with
 * a nav that does not fold, a phone shows no trail at all.
 */
function Trail({ trail, phone }: { trail: Crumb[]; phone: boolean }) {
  return (
    <nav
      aria-label="Breadcrumb"
      className={cn("min-w-0", !phone && "max-sm:hidden")}
    >
      <ol className="flex gap-2">
        {trail.map(({ label, href }, index) => {
          const last = index === trail.length - 1
          return (
            <li
              key={label}
              className={cn("flex gap-2", last ? "min-w-0" : "max-sm:hidden")}
            >
              <span aria-hidden="true" className="text-muted-foreground">
                /
              </span>
              {href && !last ? (
                <a href={href} className={cornerLink}>
                  {label}
                </a>
              ) : (
                <span aria-current="page" className="truncate uppercase">
                  {label}
                </span>
              )}
            </li>
          )
        })}
      </ol>
    </nav>
  )
}

/**
 * The top corners: the zyx mark, which mirrors itself on hover, the path to
 * the current page beside it, and the page nav. The mark links to `home`:
 * "/" on www.zyx.tw, www.zyx.tw everywhere else. Its tip says where: "Home"
 * or the host.
 */
export function TopCorners({
  home = "https://www.zyx.tw",
  label = "zyx.tw",
  markTip = home.startsWith("/") ? "Home" : new URL(home).host,
  trail,
  nav,
  foldNav = false,
  scrolls = false,
  className,
}: {
  home?: string
  /** The mark's accessible name. */
  label?: string
  markTip?: React.ReactNode
  /** The steps from the home page to this one; none on the home page. */
  trail?: Crumb[]
  nav?: React.ReactNode
  /** On a phone, fold the nav behind a MENU link so the trail has room. */
  foldNav?: boolean
  /** The page scrolls: a solid band behind the corners keeps them readable. */
  scrolls?: boolean
  /** On each corner, e.g. an entrance animation or a theme scope. */
  className?: string
}) {
  return (
    /* The band is solid, never a fade: Safari tints its status bar from a
       fixed layer at the top edge, and a fade leaves a seam under it. It
       is the gutter, a 24px line and the gutter again (64px on a phone,
       88px from lg up), past the TV bezel when there is one. */
    <header
      data-slot="corner-band"
      data-screensaver-hide
      className={cn(
        scrolls && "fixed inset-x-0 top-0 z-50 h-corner-band bg-background"
      )}
    >
      {/* With a trail the corner ends 288px from the right edge, clear of a
          four-item nav, so a long name truncates instead of running into it.
          A phone has no room for both: there the nav marks the page, or,
          folded behind MENU, leaves the trail 96px to the right edge. */}
      <Corner
        at="top-left"
        className={cn(
          trail?.length && "gap-2 sm:right-72",
          trail?.length && (foldNav || !nav) && "max-sm:right-24",
          className
        )}
      >
        <CornerTip tip={markTip}>
          <a
            href={home}
            aria-label={label}
            className="group shrink-0 outline-offset-4 focus-visible:outline-2"
          >
            {/* 20 px tall, the corners' line height. */}
            <ZyxMark className="h-5 w-auto group-hover:-scale-x-100 motion-safe:transition-transform motion-safe:duration-overlay" />
          </a>
        </CornerTip>
        {trail && trail.length > 0 && (
          <Trail trail={trail} phone={foldNav || !nav} />
        )}
      </Corner>
      {nav && (
        <Corner at="top-right" className={className}>
          {foldNav ? (
            <>
              <div className="flex max-sm:hidden">{nav}</div>
              <CornerMenu linkClassName={cornerLink} className="sm:hidden">
                {nav}
              </CornerMenu>
            </>
          ) : (
            nav
          )}
        </Corner>
      )}
    </header>
  )
}

/**
 * The bottom corners: secondary links (privacy, source, Markdown) and the
 * copyright, whose tip names its holder. On a narrow screen the links wrap
 * upward instead of running into the copyright. With `scrolls` they are the
 * page's last line instead: in the flow, 12px from the bottom, pushed down
 * by `mt-auto` when the page sits in a `flex min-h-dvh flex-col` box.
 */
export function BottomCorners({
  links,
  copyrightTip = "zyx",
  scrolls = false,
  className,
}: {
  links?: React.ReactNode
  copyrightTip?: React.ReactNode
  /** The page scrolls: the corners are its last line, not fixed over it. */
  scrolls?: boolean
  /** On each corner, e.g. an entrance animation or a theme scope. */
  className?: string
}) {
  const year = new Date().getFullYear()
  /* A prerendered page keeps the year it was built in; a client render in a
     later year leaves that text rather than tearing the tree down over one
     number. */
  const copyright = (
    <CornerTip tip={copyrightTip}>
      <p
        className="text-muted-foreground tabular-nums"
        suppressHydrationWarning
      >
        © {year}
      </p>
    </CornerTip>
  )

  if (scrolls) {
    return (
      <footer
        data-screensaver-hide
        className="mt-auto flex items-end gap-5 px-(--gutter) pb-(--gutter) text-body text-foreground"
      >
        {links && (
          <CornerScope at="bottom-left">
            <div
              className={cn(
                "flex min-w-0 flex-1 flex-wrap items-center gap-x-4 gap-y-1",
                className
              )}
            >
              {links}
            </div>
          </CornerScope>
        )}
        <CornerScope at="bottom-right">
          <div className={cn("ml-auto flex items-center", className)}>
            {copyright}
          </div>
        </CornerScope>
      </footer>
    )
  }

  return (
    <footer data-screensaver-hide>
      {links && (
        // Ends 124px from the right edge: the copyright, its inset and a
        // 20px gap.
        <Corner
          at="bottom-left"
          className={cn("right-31 flex-wrap gap-y-1", className)}
        >
          {links}
        </Corner>
      )}
      <Corner at="bottom-right" className={className}>
        {copyright}
      </Corner>
    </footer>
  )
}
