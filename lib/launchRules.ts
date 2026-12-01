import type { Brand } from "@/convex/taskPlan"
import type { Task } from "@/lib/model"

export function launchGaps(tasks: Task[]): string[] {
  const gaps: string[] = []
  if (tasks.some((task) => task.label && !task.labelPhotoUrl)) gaps.push("欠標籤相")
  if (tasks.some((task) => task.gate && task.status !== "done")) gaps.push("欠首批單車確認")
  return gaps
}

export function canLaunch(brand: Brand, tasks: Task[]): boolean {
  void brand
  return launchGaps(tasks).length === 0
}
