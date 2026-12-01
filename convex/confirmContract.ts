import { v } from "convex/values"
import { tasksForBrand } from "./taskPlan"
import { mutation } from "./_generated/server"

export const confirm = mutation({
  args: { spotId: v.id("spots") },
  handler: async (ctx, { spotId }) => {
    const spot = await ctx.db.get(spotId)
    if (!spot || spot.contractStatus === "signed" || !spot.targetLaunchDate) return
    const now = Date.now()
    await ctx.db.patch(spotId, {
      contractStatus: "signed",
      status: "preparing",
      signedAt: now,
    })
    for (const task of tasksForBrand(spot.brand, spot.targetLaunchDate)) {
      await ctx.db.insert("tasks", {
        spotId,
        department: task.department,
        kind: task.kind,
        title: task.title,
        dueDate: task.dueDate,
        status: "todo",
        label: task.label,
        gate: task.gate,
      })
    }
  },
})
