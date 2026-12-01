"use client"

import { FormEvent, useMemo, useState } from "react"
import { useRouter } from "next/navigation"
import { BrandFrame } from "@/components/field/BrandFrame"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select } from "@/components/ui/select"
import type { Brand } from "@/convex/taskPlan"
import { capacity } from "@/lib/capacity"
import { addCalendarDays, hkDateString } from "@/lib/hkDates"
import { brandLabel, statusLabel, type Spot } from "@/lib/model"
import type { NewSpotInput } from "@/lib/seedData"

export function FieldHome({
  spots,
  onCreate,
}: {
  spots: Spot[]
  onCreate: (input: NewSpotInput) => string | Promise<string>
}) {
  const router = useRouter()
  const visible = spots.filter((spot) => spot.status !== "live")
  const [lengthM, setLengthM] = useState("10")
  const [widthM, setWidthM] = useState("3")
  const [brand, setBrand] = useState<Brand>("harbourgo")
  const [photo, setPhoto] = useState<string | null>(null)
  const liveCapacity = useMemo(() => capacity(Number(lengthM), Number(widthM)), [lengthM, widthM])
  const defaultLaunch = useMemo(() => addCalendarDays(hkDateString(new Date()), 21), [])

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const id = await onCreate({
      name: String(form.get("name") || ""),
      district: String(form.get("district") || ""),
      address: String(form.get("address") || ""),
      brand,
      latitude: Number(form.get("latitude")),
      longitude: Number(form.get("longitude")),
      lengthM: Number(lengthM),
      widthM: Number(widthM),
      scenePhotoUrl: photo,
      partnerName: String(form.get("partnerName") || ""),
      partnerPhone: String(form.get("partnerPhone") || ""),
      patrolFrequency: String(form.get("patrolFrequency") || ""),
      targetLaunchDate: String(form.get("targetLaunchDate") || ""),
    })
    router.push(`/field/${id}`)
  }

  return (
    <div className="mx-auto min-h-dvh max-w-[480px] bg-[#F4FCFF] px-4 py-4 text-[#141414]">
      <header className="mb-4 flex items-center justify-between">
        <h1 className="text-[22px] font-medium">睇位</h1>
        <a href="/office" className="text-sm text-[#515151]">
          內勤
        </a>
      </header>
      <ul className="mb-4 space-y-2">
        {visible.map((spot) => (
          <li key={spot.id}>
            <a href={`/field/${spot.id}`} className="flex items-center justify-between rounded-lg bg-white px-3 py-3">
              <span>{spot.name}</span>
              <span className="text-xs text-[#515151]">{statusLabel(spot.status)}</span>
            </a>
          </li>
        ))}
      </ul>
      <form onSubmit={submit} className="space-y-3 rounded-xl bg-white p-4">
        <Field name="name" label="名稱" defaultValue="荃灣海濱公園" />
        <Field name="district" label="地區" defaultValue="荃灣" />
        <Field name="address" label="地址" defaultValue="荃灣海濱公園近單車徑" />
        <Label>品牌</Label>
        <Select value={brand} onChange={(event) => setBrand(event.target.value as Brand)}>
          <option value="locobike">LocoBike</option>
          <option value="harbourgo">Harbour Go</option>
          <option value="shared">共享區</option>
        </Select>
        <div className="grid grid-cols-2 gap-3">
          <Field name="latitude" label="緯度" defaultValue="22.3662" />
          <Field name="longitude" label="經度" defaultValue="114.1105" />
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <Label>長</Label>
            <Input value={lengthM} onChange={(event) => setLengthM(event.target.value)} inputMode="decimal" />
          </div>
          <div>
            <Label>闊</Label>
            <Input value={widthM} onChange={(event) => setWidthM(event.target.value)} inputMode="decimal" />
          </div>
        </div>
        <div>
          <p className="text-xs text-[#515151]">容量</p>
          <p className="font-figure text-[40px] font-bold leading-none text-[#112C39]">{Number.isFinite(liveCapacity) ? liveCapacity : 0}</p>
          <p className="mt-2 text-sm text-[#515151]">可用面積 = 長 × 闊 × 0.8，再除 1.4 向下取整</p>
          <p className="text-sm text-[#515151]">8 米 × 2 米 = 9</p>
        </div>
        <BrandFrame brand={brand} src={photo} alt="現場相" />
        <Label>現場相</Label>
        <Input
          type="file"
          accept="image/*"
          capture="environment"
          onChange={(event) => {
            const file = event.target.files?.[0]
            if (!file) return
            const reader = new FileReader()
            reader.onload = () => setPhoto(String(reader.result))
            reader.readAsDataURL(file)
          }}
        />
        <Field name="partnerName" label="合作方" defaultValue="荃灣海濱場地" />
        <Field name="partnerPhone" label="電話" defaultValue="9000 0000" />
        <Field name="patrolFrequency" label="巡查頻次" defaultValue="每日兩班" />
        <Field name="targetLaunchDate" label="目標上線日" type="date" defaultValue={defaultLaunch} />
        <Button className="h-11 w-full" type="submit">
          儲存為候選
        </Button>
      </form>
    </div>
  )
}

function Field({
  name,
  label,
  defaultValue,
  type = "text",
}: {
  name: string
  label: string
  defaultValue?: string
  type?: string
}) {
  return (
    <div>
      <Label htmlFor={name}>{label}</Label>
      <Input id={name} name={name} defaultValue={defaultValue} type={type} />
    </div>
  )
}

export function FieldSpot({ spot }: { spot: Spot }) {
  return (
    <div className="mx-auto min-h-dvh max-w-[480px] bg-[#F4FCFF] px-4 py-4 text-[#141414]">
      <a href="/field" className="text-sm text-[#515151]">
        返回
      </a>
      <div className="mt-3 flex items-start justify-between">
        <div>
          <p className="text-sm text-[#7359A6]">{brandLabel(spot.brand)}</p>
          <h1 className="text-[22px] font-medium">{spot.name}</h1>
        </div>
        <p className="font-figure text-lg font-bold text-[#7359A6]">{spot.code}</p>
      </div>
      <p className="mt-1 text-sm text-[#515151]">{statusLabel(spot.status)}</p>
      <div className="mt-4">
        <BrandFrame brand={spot.brand} src={spot.scenePhotoUrl} alt={`${spot.name}現場相`} />
      </div>
      <section className="mt-4 rounded-xl bg-white p-4">
        <p className="text-xs text-[#515151]">容量</p>
        <p className="font-figure text-[40px] font-bold text-[#112C39]">
          {spot.capacity}
          <span className="ml-2 text-base font-medium text-[#44B0E2]">部</span>
        </p>
        <div className="mt-3 grid grid-cols-2 gap-2 text-sm">
          <div className="rounded-lg bg-[#F4FCFF] p-3">
            <p className="text-xs text-[#515151]">長</p>
            <p className="font-figure text-xl font-bold">{spot.lengthM} 米</p>
          </div>
          <div className="rounded-lg bg-[#F4FCFF] p-3">
            <p className="text-xs text-[#515151]">闊</p>
            <p className="font-figure text-xl font-bold">{spot.widthM} 米</p>
          </div>
        </div>
      </section>
      <a
        href={`/field/${spot.id}/proposal`}
        className="mt-4 flex h-11 items-center justify-center rounded-lg bg-[#44B0E2] text-sm font-medium text-[#112C39]"
      >
        匯出提案
      </a>
    </div>
  )
}
