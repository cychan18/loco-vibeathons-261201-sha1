import { hkDateString, hkDayEnd } from "../lib/hkDates.ts"

export type AlertTask = {
  status: "todo" | "doing" | "blocked" | "done"
  dueDate: string
}

export function isTaskAlert(task: AlertTask, now: Date): boolean {
  if (task.status === "done") return false
  if (task.status === "blocked") return true
  const today = hkDateString(now)
  if (task.dueDate <= today) return true
  return hkDayEnd(task.dueDate) - now.getTime() < 24 * 60 * 60 * 1000
}
