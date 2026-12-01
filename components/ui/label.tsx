import { LabelHTMLAttributes } from "react"
import { cn } from "@/lib/utils"

export function Label(props: LabelHTMLAttributes<HTMLLabelElement>) {
  return <label {...props} className={cn("mb-1 block text-xs text-[#515151]", props.className)} />
}
