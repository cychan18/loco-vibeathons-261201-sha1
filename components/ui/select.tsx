import { SelectHTMLAttributes } from "react"
import { cn } from "@/lib/utils"

export function Select(props: SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <select
      {...props}
      className={cn(
        "h-11 w-full rounded-lg border border-[#979797] bg-white px-3 text-sm text-[#141414] outline-none focus:ring-2 focus:ring-[#44B0E2]",
        props.className,
      )}
    />
  )
}
