"use client"

import type { ReactNode } from "react"
import { BrandFrame } from "@/components/field/BrandFrame"
import { capacity, formatMeasure, usableArea } from "@/lib/capacity"
import { brandLabel, frequencyLabel, type Spot } from "@/lib/model"
import { clauseLines, suitabilityLines } from "@/lib/proposalCopy"

export function ProposalPages({ spot, taskCount }: { spot: Spot; taskCount: number }) {
  const signed = spot.contractStatus === "signed"
  const bikes = capacity(spot.lengthM, spot.widthM)
  const usable = formatMeasure(usableArea(spot.lengthM, spot.widthM))
  return (
    <div className="min-h-dvh bg-[#F4FCFF] px-4 py-6 text-[#141414] print:bg-white">
      <div className="mx-auto mb-6 flex max-w-[800px] justify-end print:hidden">
        <button className="rounded-lg bg-[#44B0E2] px-4 py-2 text-sm font-medium text-[#112C39]" onClick={() => window.print()}>
          匯出提案
        </button>
      </div>
      <div className="mx-auto flex max-w-[800px] flex-col gap-6">
        <Sheet title="場地合適性">
          <p className="font-figure text-sm">{spot.code}</p>
          <h1 className="text-[22px] font-medium">{spot.name}</h1>
          <p>
            {spot.district} · {spot.address} · {brandLabel(spot.brand)}
          </p>
          <div className="mt-4">
            <BrandFrame brand={spot.brand} src={spot.scenePhotoUrl} alt="現場相" />
          </div>
          {suitabilityLines(spot.brand).map((line) => (
            <p key={line} className="mt-3">
              {line}
            </p>
          ))}
        </Sheet>
        <Sheet title="長度與預計泊數">
          <p>長 {spot.lengthM} 米</p>
          <p>闊 {spot.widthM} 米</p>
          <p>安全緩衝兩成</p>
          <p>單車佔地 2 米 × 0.7 米</p>
          <p className="font-figure mt-4 text-[40px] font-bold">{bikes}</p>
          <p className="font-figure mt-2 text-sm">可用面積 {usable}，{bikes} 部</p>
          <p className="text-sm text-[#515151]">可用面積 = 長 × 闊 × 0.8，再除 1.4 向下取整</p>
        </Sheet>
        <Sheet title="合作價值">
          <p>{spot.partnerName}</p>
          <p className="font-figure">{spot.partnerPhone || "—"}</p>
          <p>巡查頻次 {frequencyLabel(spot.patrolFrequency)}</p>
          {clauseLines(spot.brand).map((line) => (
            <p key={line} className="mt-3">
              {line}
            </p>
          ))}
          <p className="mt-4 font-medium">{signed ? "已確認" : "未簽署"}</p>
          {signed && spot.signedAt ? (
            <p className="font-figure text-sm text-[#515151]">
              {new Intl.DateTimeFormat("zh-HK", {
                timeZone: "Asia/Hong_Kong",
                dateStyle: "medium",
                timeStyle: "short",
              }).format(spot.signedAt)}
            </p>
          ) : null}
          <p className="mt-2 text-xs text-[#515151]">任務 {taskCount}</p>
        </Sheet>
      </div>
    </div>
  )
}

function Sheet({ title, children }: { title: string; children: ReactNode }) {
  return (
    <article className="min-h-[297mm] rounded-sm bg-white p-10 shadow-sm print:shadow-none">
      <h2 className="text-lg font-medium">{title}</h2>
      <div className="mt-4">{children}</div>
      <p className="mt-10 text-xs text-[#515151]">比賽演示文本</p>
    </article>
  )
}
