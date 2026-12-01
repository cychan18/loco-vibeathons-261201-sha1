import type { ReactNode } from "react"
import type { Brand } from "@/convex/taskPlan"
import { brandLabel } from "@/lib/model"

const frame = {
  locobike: { border: "#F5C400", plate: "#F5C400", text: "#112C39", label: "LocoBike" },
  harbourgo: { border: "#73CF55", plate: "#73CF55", text: "#112C39", label: "Harbour Go" },
  shared: { border: "#F5C400", plate: "#F5C400", text: "#112C39", label: "LocoBike" },
} as const

export function BrandFrame({
  brand,
  src,
  alt,
}: {
  brand: Brand
  src: string | null
  alt: string
}) {
  const photo = src ? (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={src} alt={alt} className="h-56 w-full object-cover" />
  ) : (
    <div className="flex h-56 items-center justify-center bg-[#DAEFF9] text-sm text-[#515151]">相片</div>
  )
  if (brand === "shared") {
    return (
      <div className="grid grid-cols-2 gap-2">
        <Frame brand="locobike">{photo}</Frame>
        <Frame brand="harbourgo">{photo}</Frame>
      </div>
    )
  }
  return <Frame brand={brand}>{photo}</Frame>
}

function Frame({ brand, children }: { brand: "locobike" | "harbourgo"; children: ReactNode }) {
  const tone = frame[brand]
  return (
    <div className="overflow-hidden rounded-lg border-2" style={{ borderColor: tone.border }}>
      <div className="px-3 py-1 text-xs font-medium" style={{ background: tone.plate, color: tone.text }}>
        {tone.label}
      </div>
      {children}
    </div>
  )
}

export function BrandChip({ brand }: { brand: Brand }) {
  const harbour = brand !== "locobike"
  return (
    <span
      className="rounded-full px-2 py-0.5 text-xs"
      style={{
        background: harbour ? "#7359A6" : "#44B0E2",
        color: harbour ? "#FFFFFF" : "#112C39",
      }}
    >
      {brandLabel(brand)}
    </span>
  )
}
