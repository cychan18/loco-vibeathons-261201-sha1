"use client"

import dynamic from "next/dynamic"
import { useMemo, useState } from "react"
import { useRouter } from "next/navigation"
import QRCode from "qrcode"
import { useEffect } from "react"
import { BrandFrame } from "@/components/field/BrandFrame"
import { Button } from "@/components/ui/button"
import { isTaskAlert } from "@/convex/taskAlert"
import { launchGaps } from "@/lib/launchRules"
import {
  COLUMNS,
  brandLabel,
  frequencyLabel,
  statusLabel,
  taskStatusLabel,
  type Spot,
  type Task,
  type TaskStatus,
} from "@/lib/model"

const SpotMap = dynamic(() => import("./SpotMap"), { ssr: false })

const statuses: TaskStatus[] = ["todo", "doing", "blocked", "done"]

export function OfficeScreen({
  spots,
  tasks,
  onConfirm,
  onStatus,
  onLabelPhoto,
  onLaunch,
}: {
  spots: Spot[]
  tasks: Task[]
  onConfirm: (spotId: string) => void
  onStatus: (taskId: string, status: TaskStatus, reason: string) => void
  onLabelPhoto: (taskId: string, file: File) => void
  onLaunch: (spotId: string) => void
}) {
  const [brand, setBrand] = useState("全部")
  const [district, setDistrict] = useState("全部")
  const [status, setStatus] = useState("全部")
  const [tab, setTab] = useState<"map" | "board">("map")
  const [selected, setSelected] = useState<string | null>(null)
  const now = useMemo(() => new Date(), [spots, tasks])
  const districts = ["全部", ...new Set(spots.map((spot) => spot.district))]
  const visible = spots.filter((spot) => {
    if (brand !== "全部" && brandLabel(spot.brand) !== brand) return false
    if (district !== "全部" && spot.district !== district) return false
    if (status !== "全部" && statusLabel(spot.status) !== status) return false
    return true
  })
  const alerts = tasks.filter((task) => isTaskAlert(task, now)).length
  const spot = spots.find((item) => item.id === selected) ?? null

  return (
    <div className="flex min-h-dvh bg-[#F4FCFF] text-[#141414]">
      <div className="flex min-w-0 flex-1 flex-col">
      <header className="flex items-center justify-between px-4 py-3 md:px-6">
        <div className="flex items-center gap-3">
          <span className="text-[22px] font-medium text-[#44B0E2]">LocoSpot</span>
          <span className="rounded-full bg-white px-3 py-1 text-xs text-[#515151]">內勤操作台</span>
        </div>
        <a href="/field" className="rounded-lg bg-[#44B0E2] px-4 py-2 text-sm font-medium text-[#112C39]">
          外勤
        </a>
      </header>
      <FilterBar
        brand={brand}
        district={district}
        status={status}
        districts={districts}
        alerts={alerts}
        total={spots.length}
        onBrand={setBrand}
        onDistrict={setDistrict}
        onStatus={setStatus}
      />
      <div className="flex gap-2 px-4 md:hidden">
        {(["map", "board"] as const).map((item) => (
          <button
            key={item}
            className={`h-11 flex-1 rounded-lg text-sm ${tab === item ? "bg-[#44B0E2] text-[#112C39]" : "bg-white text-[#515151]"}`}
            onClick={() => setTab(item)}
          >
            {item === "map" ? "地圖" : "交接"}
          </button>
        ))}
      </div>
      <main className="flex flex-col gap-3 p-4 md:h-[calc(100dvh-132px)] md:px-6">
        <section className={`relative z-0 min-h-[320px] overflow-hidden rounded-xl border border-[#979797]/40 bg-white md:h-[46%] ${tab === "board" ? "hidden md:block" : ""}`}>
          <SpotMap spots={visible} onSelect={setSelected} />
        </section>
        <section className={`min-h-0 flex-1 overflow-auto rounded-xl border border-[#979797]/40 bg-white p-3 ${tab === "map" ? "hidden md:block" : ""}`}>
          <Board spots={spots} tasks={tasks} now={now} onStatus={onStatus} onLabelPhoto={onLabelPhoto} />
        </section>
      </main>
      </div>
      {spot ? (
        <SpotFile
          spot={spot}
          tasks={tasks.filter((task) => task.spotId === spot.id)}
          onClose={() => setSelected(null)}
          onConfirm={() => onConfirm(spot.id)}
          onLaunch={() => onLaunch(spot.id)}
        />
      ) : null}
    </div>
  )
}

function FilterBar(props: {
  brand: string
  district: string
  status: string
  districts: string[]
  alerts: number
  total: number
  onBrand: (value: string) => void
  onDistrict: (value: string) => void
  onStatus: (value: string) => void
}) {
  return (
    <div className="flex flex-wrap items-center gap-3 px-4 pb-3 text-sm md:px-6">
      <Chips label="品牌" value={props.brand} options={["全部", "LocoBike", "Harbour Go", "共享區"]} onChange={props.onBrand} />
      <Chips label="地區" value={props.district} options={props.districts} onChange={props.onDistrict} />
      <Chips label="狀態" value={props.status} options={["全部", "候選", "籌備中", "運作中"]} onChange={props.onStatus} />
      <span className="ml-auto text-xs text-[#515151]">監控中泊位 {props.total}</span>
      <span className="text-xs text-[#E76863]">需要跟進 {props.alerts}</span>
    </div>
  )
}

function Chips({
  label,
  value,
  options,
  onChange,
}: {
  label: string
  value: string
  options: string[]
  onChange: (value: string) => void
}) {
  return (
    <div className="flex items-center gap-1">
      <span className="text-xs text-[#515151]">{label}</span>
      {options.map((option) => (
        <button
          key={option}
          className={`rounded-full px-3 py-1 ${value === option ? "bg-[#44B0E2] text-[#112C39]" : "bg-white text-[#515151]"}`}
          onClick={() => onChange(option)}
        >
          {option}
        </button>
      ))}
    </div>
  )
}

function Board({
  spots,
  tasks,
  now,
  onStatus,
  onLabelPhoto,
}: {
  spots: Spot[]
  tasks: Task[]
  now: Date
  onStatus: (taskId: string, status: TaskStatus, reason: string) => void
  onLabelPhoto: (taskId: string, file: File) => void
}) {
  return (
    <div>
      <div className="mb-3 flex items-center justify-between gap-3">
        <h2 className="text-sm font-medium">泊位跨部門交接進度板</h2>
        <p className="text-xs text-[#515151]">待辦 · 進行中 · 受阻 · 已完成</p>
      </div>
      <div className="grid grid-cols-1 gap-3 md:grid-cols-5">
        {COLUMNS.map((column) => {
          const cards = tasks.filter((task) => task.department === column.key)
          return (
            <div key={column.key} className="min-w-0">
              <div className="mb-2 flex items-center justify-between text-sm">
                <span>
                  {column.n} {column.label}
                </span>
                <span className="rounded-full bg-[#F4FCFF] px-2 text-xs text-[#515151]">{cards.length}</span>
              </div>
              <div className="space-y-2">
                {cards.map((task) => {
                  const spot = spots.find((item) => item.id === task.spotId)
                  if (!spot) return null
                  const alert = isTaskAlert(task, now)
                  return (
                    <article
                      key={task.id}
                      className={`rounded-lg border bg-white p-3 ${alert ? "alert-card border-2 border-[#E76863]" : "border-[#979797]"}`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <span className="font-figure text-sm font-bold">{spot.code}</span>
                        <span
                          className="rounded-full px-2 py-0.5 text-[11px]"
                          style={{
                            background: spot.brand === "locobike" ? "#44B0E2" : "#EDE4F7",
                            color: spot.brand === "locobike" ? "#112C39" : "#7359A6",
                          }}
                        >
                          {brandLabel(spot.brand)}
                        </span>
                      </div>
                      <p className="mt-1 text-sm">{spot.name}</p>
                      <p className="text-sm text-[#515151]">{task.title}</p>
                      {alert && task.blockedReason ? (
                        <p className="mt-2 rounded-md bg-[#FFE8E6] p-2 text-xs text-[#402320]">受阻原因 {task.blockedReason}</p>
                      ) : null}
                      {alert && !task.blockedReason ? (
                        <p className="mt-2 rounded-md bg-[#FFE8E6] p-2 text-xs text-[#402320]">截止日：{task.dueDate}</p>
                      ) : null}
                      <TaskControls task={task} onStatus={onStatus} onLabelPhoto={onLabelPhoto} />
                    </article>
                  )
                })}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

function TaskControls({
  task,
  onStatus,
  onLabelPhoto,
}: {
  task: Task
  onStatus: (taskId: string, status: TaskStatus, reason: string) => void
  onLabelPhoto: (taskId: string, file: File) => void
}) {
  const [reason, setReason] = useState(task.blockedReason ?? "")
  const [error, setError] = useState("")
  return (
    <div className="mt-2 space-y-2">
      <div className="flex items-center justify-between text-xs text-[#515151]">
        <span>{taskStatusLabel(task.status)}</span>
        <span className="font-figure">{task.dueDate}</span>
      </div>
      <select
        className="h-9 w-full rounded-lg border border-[#979797] bg-white px-2 text-xs"
        value={task.status}
        onChange={(event) => {
          const next = event.target.value as TaskStatus
          if (next === "done" && task.label && !task.labelPhotoUrl) {
            setError("要先上傳標籤相")
            return
          }
          if (next === "blocked" && !reason.trim()) {
            setError("轉去受阻要填原因")
            return
          }
          setError("")
          onStatus(task.id, next, reason)
        }}
      >
        {statuses.map((status) => (
          <option key={status} value={status}>
            {taskStatusLabel(status)}
          </option>
        ))}
      </select>
      {task.label ? (
        <label className="block text-xs text-[#515151]">
          標籤相片
          <input
            className="mt-1 block w-full text-xs"
            type="file"
            accept="image/*"
            onChange={(event) => {
              const file = event.target.files?.[0]
              if (file) onLabelPhoto(task.id, file)
            }}
          />
        </label>
      ) : null}
      <input
        className="h-9 w-full rounded-lg border border-[#979797] px-2 text-xs"
        placeholder="受阻原因"
        value={reason}
        onChange={(event) => setReason(event.target.value)}
      />
      {error ? <p className="text-xs text-[#E76863]">{error}</p> : null}
    </div>
  )
}

function SpotFile({
  spot,
  tasks,
  onClose,
  onConfirm,
  onLaunch,
}: {
  spot: Spot
  tasks: Task[]
  onClose: () => void
  onConfirm: () => void
  onLaunch: () => void
}) {
  const router = useRouter()
  const gaps = launchGaps(tasks)
  const [qr, setQr] = useState("")
  useEffect(() => {
    const url = `${window.location.origin}/field/${spot.id}`
    void QRCode.toDataURL(url, { margin: 1, color: { dark: "#141414", light: "#F8F8F8" } }).then(setQr)
  }, [spot.id])
  return (
    <aside className="h-dvh w-full max-w-md shrink-0 overflow-auto border-l border-[#979797]/40 bg-[#F8F8F8] p-5 max-md:fixed max-md:inset-y-0 max-md:right-0 max-md:z-20 md:w-[22rem]">
        <button className="text-sm text-[#515151]" onClick={onClose}>
          返回地圖
        </button>
        <div className="mt-3 flex items-start justify-between gap-3">
          <h2 className="text-[22px] font-medium">{spot.name}</h2>
          <span className="font-figure text-lg font-bold text-[#7359A6]">{spot.code}</span>
        </div>
        <p className="mt-1 text-sm text-[#515151]">
          {brandLabel(spot.brand)} · {statusLabel(spot.status)}
        </p>
        <div className="mt-4">
          <BrandFrame brand={spot.brand} src={spot.scenePhotoUrl} alt={`${spot.name}相片`} />
        </div>
        <dl className="mt-4 divide-y divide-[#979797]/40 text-sm">
          <Row label="地區" value={spot.district} />
          <Row label="地址" value={spot.address} />
          <Row label="經緯度" value={`${spot.latitude}, ${spot.longitude}`} figure />
          <Row label="容量" value={String(spot.capacity)} figure />
          <Row label="合作方" value={spot.partnerName} />
          <Row label="電話" value={spot.partnerPhone || "—"} figure />
          <Row label="巡查頻次" value={frequencyLabel(spot.patrolFrequency)} />
          <Row label="目標上線日" value={spot.targetLaunchDate ?? "—"} figure />
          <Row label="合約" value={spot.contractStatus === "signed" ? "已確認" : "未簽署"} />
        </dl>
        {qr ? (
          <div className="mt-4">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={qr} alt="去外勤頁的 QR" className="h-28 w-28 bg-white" />
            <p className="font-figure mt-1 text-xs text-[#515151]">/field/{spot.id}</p>
          </div>
        ) : null}
        {spot.contractStatus === "none" ? (
          <Button className="mt-4 h-11 w-full" onClick={onConfirm} disabled={!spot.targetLaunchDate}>
            確認合約
          </Button>
        ) : null}
        {spot.status === "preparing" ? (
          <div className="mt-4">
            <Button className="h-11 w-full" disabled={gaps.length > 0} onClick={onLaunch}>
              上線
            </Button>
            {gaps.map((gap) => (
              <p key={gap} className="mt-2 text-sm text-[#E76863]">
                {gap}
              </p>
            ))}
            <p className="mt-2 text-xs text-[#515151]">圍欄、IoT、排班未完成都唔會擋住上線。</p>
          </div>
        ) : null}
        <button className="mt-4 text-sm text-[#44B0E2]" onClick={() => router.push(`/field/${spot.id}`)}>
          去外勤頁
        </button>
    </aside>
  )
}

function Row({ label, value, figure }: { label: string; value: string; figure?: boolean }) {
  return (
    <div className="flex justify-between gap-4 py-2">
      <dt className="text-[#515151]">{label}</dt>
      <dd className={figure ? "font-figure" : ""}>{value}</dd>
    </div>
  )
}
