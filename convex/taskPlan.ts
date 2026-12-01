import { addCalendarDays } from "../lib/hkDates.ts"

export type Brand = "locobike" | "harbourgo" | "shared"
export type Department = "it" | "ops" | "patrol" | "sourcing" | "marshal"

export type PlannedTask = {
  kind: string
  department: Department
  title: string
  offsetDays: number
  label: boolean
  gate: boolean
  dueDate: string
}

type Row = Omit<PlannedTask, "dueDate">

const locobike: Row[] = [
  { kind: "fence", department: "it", title: "繪製 App 電子圍欄", offsetDays: 7, label: false, gate: false },
  { kind: "fleet", department: "ops", title: "市區車隊進駐，確認首批單車到位", offsetDays: 3, label: false, gate: true },
  { kind: "street", department: "patrol", title: "排入街頭巡查，上傳地面標線相", offsetDays: 1, label: true, gate: true },
]

const harbourgo: Row[] = [
  { kind: "rack", department: "sourcing", title: "訂造泊架或站牌，上傳標籤相", offsetDays: 14, label: true, gate: true },
  { kind: "iot", department: "it", title: "海濱系統同物業 IoT 配對", offsetDays: 7, label: false, gate: false },
  { kind: "bikes", department: "ops", title: "確認首批單車到位", offsetDays: 2, label: false, gate: true },
  { kind: "roster", department: "marshal", title: "排班", offsetDays: 2, label: false, gate: false },
]

const shared: Row[] = [
  locobike[0],
  locobike[1],
  locobike[2],
  harbourgo[0],
  harbourgo[1],
  harbourgo[3],
]

export function tasksForBrand(brand: Brand, targetLaunchDate: string): PlannedTask[] {
  const rows = brand === "locobike" ? locobike : brand === "harbourgo" ? harbourgo : shared
  return rows.map((row) => ({
    ...row,
    dueDate: addCalendarDays(targetLaunchDate, -row.offsetDays),
  }))
}

export function isLabelKind(brand: Brand, kind: string): boolean {
  return tasksForBrand(brand, "2026-01-01").some((task) => task.kind === kind && task.label)
}
