import { query } from "./_generated/server"

export const list = query({
  args: {},
  handler: async (ctx) => {
    const spots = await ctx.db.query("spots").collect()
    return Promise.all(
      spots.map(async (spot) => ({
        id: spot._id,
        code: spot.code,
        name: spot.name,
        district: spot.district,
        address: spot.address,
        brand: spot.brand,
        status: spot.status,
        latitude: spot.latitude,
        longitude: spot.longitude,
        lengthM: spot.lengthM,
        widthM: spot.widthM,
        capacity: spot.capacity,
        scenePhotoUrl: spot.scenePhotoId ? await ctx.storage.getUrl(spot.scenePhotoId) : null,
        partnerName: spot.partnerName,
        partnerPhone: spot.partnerPhone,
        patrolFrequency: spot.patrolFrequency,
        targetLaunchDate: spot.targetLaunchDate ?? null,
        contractStatus: spot.contractStatus,
        signedAt: spot.signedAt ?? null,
        launchedAt: spot.launchedAt ?? null,
      })),
    )
  },
})

export const tasks = query({
  args: {},
  handler: async (ctx) => {
    const rows = await ctx.db.query("tasks").collect()
    return Promise.all(
      rows.map(async (task) => ({
        id: task._id,
        spotId: task.spotId,
        department: task.department,
        kind: task.kind,
        title: task.title,
        dueDate: task.dueDate,
        status: task.status,
        blockedReason: task.blockedReason ?? null,
        labelPhotoUrl: task.labelPhotoId ? await ctx.storage.getUrl(task.labelPhotoId) : null,
        label: task.label,
        gate: task.gate,
      })),
    )
  },
})
