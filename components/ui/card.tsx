import { HTMLAttributes } from "react"
import { cn } from "@/lib/utils"

export function Card(props: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      {...props}
      className={cn("rounded-lg border border-[#979797] bg-[#F8F8F8] p-4", props.className)}
    />
  )
}
