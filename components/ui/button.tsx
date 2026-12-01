import { ButtonHTMLAttributes } from "react"
import { cn } from "@/lib/utils"

export function Button({
  variant = "primary",
  className,
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: "primary" | "secondary" }) {
  return (
    <button
      className={cn(
        "rounded-lg px-4 text-sm font-medium disabled:opacity-50",
        variant === "primary"
          ? "bg-[#44B0E2] text-[#112C39] hover:bg-[#3384A9]"
          : "border border-[#979797] bg-[#F8F8F8] text-[#141414]",
        className,
      )}
      {...props}
    />
  )
}
