import { v } from "convex/values"
import { isLabelKind } from "./taskPlan"
import { mutation } from "./_generated/server"

export const setStatus = mutation({
  args: {
    taskId: v.id("tasks"),
    status: v.union(v.literal("todo"), v.literal("doing"), v.literal("blocked"), v.literal("done")),
    blockedReason: v.optional(v.string()),
  },
  handler: async (ctx, { taskId, status, blockedReason }) => {
    const task = await ctx.db.get(taskId)
    if (!task) return
    const spot = await ctx.db.get(task.spotId)
    if (!spot) return
    const label = task.label || isLabelKind(spot.brand, task.kind)
    if (status === "done" && label && !task.labelPhotoId) return
    if (status === "blocked" && !blockedReason?.trim()) return
    await ctx.db.patch(taskId, {
      status,
      blockedReason: status === "blocked" ? blockedReason?.trim() : undefined,
    })
  },
})

export const setLabelPhoto = mutation({
  args: { taskId: v.id("tasks"), storageId: v.id("_storage") },
  handler: async (ctx, { taskId, storageId }) => {
    await ctx.db.patch(taskId, { labelPhotoId: storageId })
  },
})

export const generateUploadUrl = mutation({
  args: {},
  handler: async (ctx) => ctx.storage.generateUploadUrl(),
})
