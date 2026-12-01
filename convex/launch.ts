import { v } from "convex/values"
import { launchGaps } from "../lib/launchRules"
import { mutation } from "./_generated/server"

export const launch = mutation({
  args: { spotId: v.id("spots") },
  handler: async (ctx, { spotId }) => {
    const spot = await ctx.db.get(spotId)
    if (!spot) return
    const rows = await ctx.db
      .query("tasks")
      .withIndex("by_spot", (q) => q.eq("spotId", spotId))
      .collect()
    const tasks = await Promise.all(
      rows.map(async (task) => ({
        ...task,
        id: task._id,
        spotId: task.spotId,
        blockedReason: task.blockedReason ?? null,
        labelPhotoUrl: task.labelPhotoId ? await ctx.storage.getUrl(task.labelPhotoId) : null,
      })),
    )
    if (launchGaps(tasks).length > 0) return
    await ctx.db.patch(spotId, { status: "live", launchedAt: Date.now() })
  },
})
