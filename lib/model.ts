import type { Brand } from "@/convex/taskPlan"

export type SpotStatus = "candidate" | "preparing" | "live"
export type TaskStatus = "todo" | "doing" | "blocked" | "done"
export type Department = "it" | "ops" | "patrol" | "sourcing" | "marshal"

export type Spot = {
  id: string
  code: string
  name: string
  district: string
  address: string
  brand: Brand
  status: SpotStatus
  latitude: number
  longitude: number
  widthM: number
  lengthM: number
  capacity: number
  scenePhotoUrl: string | null
  partnerName: string
  partnerPhone: string
  patrolFrequency: string
  targetLaunchDate: string | null
  contractStatus: "none" | "signed"
  signedAt: number | null
  launchedAt: number | null
}

export type Task = {
  id: string
  spotId: string
  department: Department
  kind: string
  title: string
  dueDate: string
  status: TaskStatus
  blockedReason: string | null
  labelPhotoUrl: string | null
  label: boolean
  gate: boolean
}

export const COLUMNS: { key: Department; label: string; n: string }[] = [
  { key: "sourcing", label: "Sourcing", n: "01" },
  { key: "it", label: "IT", n: "02" },
  { key: "ops", label: "Ops", n: "03" },
  { key: "patrol", label: "Patrol", n: "04" },
  { key: "marshal", label: "海濱巡邏大使", n: "05" },
]

export function brandLabel(brand: Brand): string {
  if (brand === "locobike") return "LocoBike"
  if (brand === "harbourgo") return "Harbour Go"
  return "共享區"
}

export function statusLabel(status: SpotStatus): string {
  if (status === "candidate") return "候選"
  if (status === "preparing") return "籌備中"
  return "運作中"
}

export function taskStatusLabel(status: TaskStatus): string {
  if (status === "todo") return "待辦"
  if (status === "doing") return "進行中"
  if (status === "blocked") return "受阻"
  return "已完成"
}

export function frequencyLabel(value: string): string {
  return value.trim() ? value : "未定"
}
