import { capacity } from "../lib/capacity"
import { addCalendarDays, hkDateString } from "../lib/hkDates"
import { tasksForBrand } from "./taskPlan"
import { internalMutation } from "./_generated/server"

const pixel = Uint8Array.from(
  atob(
    "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==",
  ),
  (char) => char.charCodeAt(0),
)

export const restore = internalMutation({
  args: {},
  handler: async (ctx) => {
    const today = hkDateString(new Date())
    const signedAt = new Date(`${addCalendarDays(today, -10)}T00:00:00+08:00`).getTime()
    const launchedAt = new Date(`${addCalendarDays(today, -5)}T00:00:00+08:00`).getTime()
    const photoId = await ctx.storage.store(new Blob([pixel], { type: "image/png" }))
    const labelId = await ctx.storage.store(new Blob([pixel], { type: "image/png" }))
    const rows = [
      {
        code: "LS-2401",
        name: "沙田第一城",
        district: "沙田",
        address: "沙田第一城",
        brand: "locobike" as const,
        status: "live" as const,
        latitude: 22.3826,
        longitude: 114.2034,
        lengthM: 8,
        widthM: 2,
        partnerName: "沙田第一城管理處",
        patrolFrequency: "每日",
        targetLaunchDate: addCalendarDays(today, -30),
        launchedAt,
        done: true,
        labelKind: "street",
      },
      {
        code: "LS-2402",
        name: "中環海濱活動空間",
        district: "中環海濱",
        address: "中環海濱活動空間",
        brand: "harbourgo" as const,
        status: "live" as const,
        latitude: 22.2849,
        longitude: 114.1588,
        lengthM: 12,
        widthM: 4,
        partnerName: "海濱場地管理",
        patrolFrequency: "每日兩班",
        targetLaunchDate: addCalendarDays(today, -45),
        launchedAt,
        done: true,
        labelKind: "rack",
      },
      {
        code: "LS-2403",
        name: "將軍澳海濱長廊",
        district: "將軍澳",
        address: "將軍澳海濱長廊",
        brand: "locobike" as const,
        status: "preparing" as const,
        latitude: 22.3074,
        longitude: 114.26,
        lengthM: 10,
        widthM: 2,
        partnerName: "將軍澳海濱管理處",
        patrolFrequency: "",
        targetLaunchDate: addCalendarDays(today, 2),
        launchedAt: undefined,
        done: false,
        labelKind: "",
      },
      {
        code: "LS-2404",
        name: "大圍站公共運輸交匯處",
        district: "大圍",
        address: "大圍站公共運輸交匯處",
        brand: "shared" as const,
        status: "preparing" as const,
        latitude: 22.3726,
        longitude: 114.1786,
        lengthM: 14,
        widthM: 3,
        partnerName: "港鐵大圍站",
        patrolFrequency: "",
        targetLaunchDate: addCalendarDays(today, 21),
        launchedAt: undefined,
        done: false,
        labelKind: "",
      },
    ]

    for (const row of rows) {
      const existing = await ctx.db
        .query("spots")
        .withIndex("by_code", (q) => q.eq("code", row.code))
        .unique()
      if (existing) {
        const oldTasks = await ctx.db
          .query("tasks")
          .withIndex("by_spot", (q) => q.eq("spotId", existing._id))
          .collect()
        for (const task of oldTasks) await ctx.db.delete(task._id)
        await ctx.db.delete(existing._id)
      }
      const spotId = await ctx.db.insert("spots", {
        code: row.code,
        name: row.name,
        district: row.district,
        address: row.address,
        brand: row.brand,
        status: row.status,
        latitude: row.latitude,
        longitude: row.longitude,
        lengthM: row.lengthM,
        widthM: row.widthM,
        capacity: capacity(row.lengthM, row.widthM),
        scenePhotoId: photoId,
        partnerName: row.partnerName,
        partnerPhone: "",
        patrolFrequency: row.patrolFrequency,
        targetLaunchDate: row.targetLaunchDate,
        contractStatus: "signed",
        signedAt,
        launchedAt: row.launchedAt,
      })
      for (const task of tasksForBrand(row.brand, row.targetLaunchDate)) {
        const blocked = row.code === "LS-2404" && task.kind === "rack"
        const done = row.done || (row.code === "LS-2403" && task.kind === "fence")
        await ctx.db.insert("tasks", {
          spotId,
          department: task.department,
          kind: task.kind,
          title: task.title,
          dueDate: task.dueDate,
          status: blocked ? "blocked" : done ? "done" : "todo",
          blockedReason: blocked ? "站牌尺寸未覆實" : undefined,
          labelPhotoId: task.kind === row.labelKind ? labelId : undefined,
          label: task.label,
          gate: task.gate,
        })
      }
    }
  },
})
