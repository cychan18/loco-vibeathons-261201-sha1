import { TextareaHTMLAttributes } from "react"
import { cn } from "@/lib/utils"

export function Textarea(props: TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return (
    <textarea
      {...props}
      className={cn(
        "w-full rounded-lg border border-[#979797] bg-white px-3 py-2 text-sm text-[#141414] outline-none focus:ring-2 focus:ring-[#44B0E2]",
        props.className,
      )}
    />
  )
}
