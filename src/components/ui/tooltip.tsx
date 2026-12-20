"use client"

import { Tooltip as TooltipPrimitive } from "@base-ui/react/tooltip"

import { cn } from "../../lib/utils"
import { FrameEdges } from "./frame"

function TooltipProvider({
  delay = 0,
  ...props
}: TooltipPrimitive.Provider.Props) {
  return (
    <TooltipPrimitive.Provider
      data-slot="tooltip-provider"
      delay={delay}
      {...props}
    />
  )
}

function Tooltip({ ...props }: TooltipPrimitive.Root.Props) {
  return <TooltipPrimitive.Root data-slot="tooltip" {...props} />
}

function TooltipTrigger({ ...props }: TooltipPrimitive.Trigger.Props) {
  return <TooltipPrimitive.Trigger data-slot="tooltip-trigger" {...props} />
}

// Where a line of words has its ink. A line box keeps room above for tall
// letters and below for descenders. The tooltip shows its words in capitals,
// as the corners show theirs, and capitals and digits stand from the baseline
// to cap height, so Latin words are trimmed to those two edges.
function inkEdges(words: string) {
  // Latin only: other scripts have their own proportions and keep the line box.
  if (/[^ -\u024f]/.test(words)) return undefined
  return "[text-box:trim-both_cap_alphabetic]"
}

// A small terminal window, opaque and outlined like every layer-2 window, in
// capitals like the corners, on one line as wide as its words: a tip is a
// few words, and it opens toward the page from its corner. No arrow. Plain words are centered by their ink
// (inkEdges), so the space above and below them is the same.
function TooltipContent({
  className,
  side = "top",
  sideOffset = 8,
  align = "center",
  alignOffset = 0,
  children,
  ...props
}: TooltipPrimitive.Popup.Props &
  Pick<
    TooltipPrimitive.Positioner.Props,
    "align" | "alignOffset" | "side" | "sideOffset"
  >) {
  return (
    <TooltipPrimitive.Portal>
      <TooltipPrimitive.Positioner
        align={align}
        alignOffset={alignOffset}
        side={side}
        sideOffset={sideOffset}
        className="isolate z-50"
      >
        <TooltipPrimitive.Popup
          data-slot="tooltip-content"
          className={cn(
            "relative z-50 inline-flex min-h-10 w-max origin-(--transform-origin) items-center rounded-control bg-background px-3 py-3 text-body whitespace-nowrap text-foreground uppercase shadow-window duration-overlay data-instant:animate-none data-open:animate-in data-open:fade-in-0 data-open:zoom-in-96 data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-96",
            className
          )}
          {...props}
        >
          {typeof children === "string" ? (
            <span className={cn("block", inkEdges(children))}>{children}</span>
          ) : (
            children
          )}
          <FrameEdges />
        </TooltipPrimitive.Popup>
      </TooltipPrimitive.Positioner>
    </TooltipPrimitive.Portal>
  )
}

export { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger }
