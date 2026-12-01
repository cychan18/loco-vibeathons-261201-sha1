import { tasksForBrand } from "@/convex/taskPlan"
import { launchGaps } from "@/lib/launchRules"
import type { Spot, Task, TaskStatus } from "@/lib/model"
import { capacity } from "@/lib/capacity"
import { buildSeed, nextCode, type NewSpotInput } from "@/lib/seedData"

type Db = { spots: Spot[]; tasks: Task[] }

const seed = buildSeed(new Date())
let db: Db = seed
const listeners = new Set<() => void>()

function emit() {
  if (typeof window !== "undefined") {
    localStorage.setItem("locospot-demo-v1", JSON.stringify(db))
  }
  listeners.forEach((listener) => listener())
}

export function subscribeDemo(listener: () => void) {
  const saved = localStorage.getItem("locospot-demo-v1")
  if (saved) {
    try {
      db = JSON.parse(saved) as Db
    } catch {
      db = seed
    }
  }
  listeners.add(listener)
  const onStorage = (event: StorageEvent) => {
    if (event.key !== "locospot-demo-v1" || !event.newValue) return
    db = JSON.parse(event.newValue) as Db
    listener()
  }
  window.addEventListener("storage", onStorage)
  queueMicrotask(listener)
  return () => {
    listeners.delete(listener)
    window.removeEventListener("storage", onStorage)
  }
}

export function getDemoSnapshot(): Db {
  return db
}

export function getDemoServerSnapshot(): Db {
  return seed
}

function update(next: Db) {
  db = next
  emit()
}

export function createDemoSpot(input: NewSpotInput) {
  const spot: Spot = {
    id: crypto.randomUUID(),
    code: nextCode(db.spots.map((item) => item.code)),
    ...input,
    capacity: capacity(input.lengthM, input.widthM),
    status: "candidate",
    contractStatus: "none",
    signedAt: null,
    launchedAt: null,
    targetLaunchDate: input.targetLaunchDate || null,
  }
  update({ ...db, spots: [...db.spots, spot] })
  return spot.id
}

export function confirmDemoContract(spotId: string) {
  const spot = db.spots.find((item) => item.id === spotId)
  if (!spot || spot.contractStatus === "signed" || !spot.targetLaunchDate) return
  const planned = tasksForBrand(spot.brand, spot.targetLaunchDate)
  const tasks: Task[] = planned.map((task) => ({
    id: crypto.randomUUID(),
    spotId,
    department: task.department,
    kind: task.kind,
    title: task.title,
    dueDate: task.dueDate,
    status: "todo",
    blockedReason: null,
    labelPhotoUrl: null,
    label: task.label,
    gate: task.gate,
  }))
  update({
    spots: db.spots.map((item) =>
      item.id === spotId
        ? { ...item, contractStatus: "signed", status: "preparing", signedAt: Date.now() }
        : item,
    ),
    tasks: [...db.tasks, ...tasks],
  })
}

export function setDemoTaskStatus(taskId: string, status: TaskStatus, blockedReason: string) {
  const task = db.tasks.find((item) => item.id === taskId)
  if (!task) return
  if (status === "done" && task.label && !task.labelPhotoUrl) return
  if (status === "blocked" && !blockedReason.trim()) return
  update({
    ...db,
    tasks: db.tasks.map((item) =>
      item.id === taskId
        ? {
            ...item,
            status,
            blockedReason: status === "blocked" ? blockedReason.trim() : null,
          }
        : item,
    ),
  })
}

export function setDemoLabelPhoto(taskId: string, url: string) {
  update({
    ...db,
    tasks: db.tasks.map((task) => (task.id === taskId ? { ...task, labelPhotoUrl: url } : task)),
  })
}

export function launchDemoSpot(spotId: string) {
  const spot = db.spots.find((item) => item.id === spotId)
  if (!spot) return
  const tasks = db.tasks.filter((task) => task.spotId === spotId)
  if (launchGaps(tasks).length > 0) return
  update({
    ...db,
    spots: db.spots.map((item) =>
      item.id === spotId ? { ...item, status: "live", launchedAt: Date.now() } : item,
    ),
  })
}
