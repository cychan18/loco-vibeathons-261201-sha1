import { tasksForBrand, type Brand } from "@/convex/taskPlan"
import { addCalendarDays, hkDateString } from "@/lib/hkDates"
import type { Spot, Task } from "@/lib/model"
import { capacity } from "@/lib/capacity"

function swatch(color: string): string {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="450"><rect width="100%" height="100%" fill="${color}"/></svg>`
  return `data:image/svg+xml,${encodeURIComponent(svg)}`
}

function midnight(yyyyMmDd: string): number {
  return new Date(`${yyyyMmDd}T00:00:00+08:00`).getTime()
}

export function buildSeed(now: Date): { spots: Spot[]; tasks: Task[] } {
  const today = hkDateString(now)
  const signedAt = midnight(addCalendarDays(today, -10))
  const launchedAt = midnight(addCalendarDays(today, -5))
  const locoPhoto = swatch("#44B0E2")
  const harbourPhoto = swatch("#7359A6")
  const sharedPhoto = swatch("#8FD0EE")
  const label = swatch("#141414")

  const specs: Array<Omit<Spot, "id"> & { tasks: Array<Omit<Task, "id" | "spotId">> }> = [
    {
      code: "LS-2401",
      name: "沙田第一城",
      district: "沙田",
      address: "沙田第一城",
      brand: "locobike",
      status: "live",
      latitude: 22.3826,
      longitude: 114.2034,
      lengthM: 8,
      widthM: 2,
      capacity: capacity(8, 2),
      scenePhotoUrl: locoPhoto,
      partnerName: "沙田第一城管理處",
      partnerPhone: "",
      patrolFrequency: "每日",
      targetLaunchDate: addCalendarDays(today, -30),
      contractStatus: "signed",
      signedAt,
      launchedAt,
      tasks: tasksForBrand("locobike", addCalendarDays(today, -30)).map((task) => ({
        ...task,
        status: "done" as const,
        blockedReason: null,
        labelPhotoUrl: task.kind === "street" ? label : null,
      })),
    },
    {
      code: "LS-2402",
      name: "中環海濱活動空間",
      district: "中環海濱",
      address: "中環海濱活動空間",
      brand: "harbourgo",
      status: "live",
      latitude: 22.2849,
      longitude: 114.1588,
      lengthM: 12,
      widthM: 4,
      capacity: capacity(12, 4),
      scenePhotoUrl: harbourPhoto,
      partnerName: "海濱場地管理",
      partnerPhone: "",
      patrolFrequency: "每日兩班",
      targetLaunchDate: addCalendarDays(today, -45),
      contractStatus: "signed",
      signedAt,
      launchedAt,
      tasks: tasksForBrand("harbourgo", addCalendarDays(today, -45)).map((task) => ({
        ...task,
        status: "done" as const,
        blockedReason: null,
        labelPhotoUrl: task.kind === "rack" ? label : null,
      })),
    },
    {
      code: "LS-2403",
      name: "將軍澳海濱長廊",
      district: "將軍澳",
      address: "將軍澳海濱長廊",
      brand: "locobike",
      status: "preparing",
      latitude: 22.3074,
      longitude: 114.26,
      lengthM: 10,
      widthM: 2,
      capacity: capacity(10, 2),
      scenePhotoUrl: locoPhoto,
      partnerName: "將軍澳海濱管理處",
      partnerPhone: "",
      patrolFrequency: "",
      targetLaunchDate: addCalendarDays(today, 2),
      contractStatus: "signed",
      signedAt,
      launchedAt: null,
      tasks: tasksForBrand("locobike", addCalendarDays(today, 2)).map((task) => ({
        ...task,
        status: task.kind === "fence" ? ("done" as const) : ("todo" as const),
        blockedReason: null,
        labelPhotoUrl: null,
      })),
    },
    {
      code: "LS-2404",
      name: "大圍站公共運輸交匯處",
      district: "大圍",
      address: "大圍站公共運輸交匯處",
      brand: "shared",
      status: "preparing",
      latitude: 22.3726,
      longitude: 114.1786,
      lengthM: 14,
      widthM: 3,
      capacity: capacity(14, 3),
      scenePhotoUrl: sharedPhoto,
      partnerName: "港鐵大圍站",
      partnerPhone: "",
      patrolFrequency: "",
      targetLaunchDate: addCalendarDays(today, 21),
      contractStatus: "signed",
      signedAt,
      launchedAt: null,
      tasks: tasksForBrand("shared", addCalendarDays(today, 21)).map((task) => ({
        ...task,
        status: task.kind === "rack" ? ("blocked" as const) : ("todo" as const),
        blockedReason: task.kind === "rack" ? "站牌尺寸未覆實" : null,
        labelPhotoUrl: null,
      })),
    },
  ]

  const spots: Spot[] = []
  const tasks: Task[] = []
  for (const spec of specs) {
    const { tasks: planned, ...spot } = spec
    spots.push({ ...spot, id: spec.code })
    for (const task of planned) {
      tasks.push({ ...task, id: `${spec.code}-${task.kind}`, spotId: spec.code })
    }
  }
  return { spots, tasks }
}

export function nextCode(codes: string[]): string {
  const max = codes.reduce((highest, code) => {
    const value = Number(code.slice(3))
    return Number.isFinite(value) ? Math.max(highest, value) : highest
  }, 2400)
  return `LS-${String(max + 1).padStart(4, "0")}`
}

export type NewSpotInput = {
  name: string
  district: string
  address: string
  brand: Brand
  latitude: number
  longitude: number
  lengthM: number
  widthM: number
  scenePhotoUrl: string | null
  partnerName: string
  partnerPhone: string
  patrolFrequency: string
  targetLaunchDate: string
}
