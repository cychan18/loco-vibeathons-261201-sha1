import { v } from "convex/values"
import { capacity } from "../lib/capacity"
import { nextCode } from "../lib/seedData"
import { mutation } from "./_generated/server"

export const create = mutation({
  args: {
    name: v.string(),
    district: v.string(),
    address: v.string(),
    brand: v.union(v.literal("locobike"), v.literal("harbourgo"), v.literal("shared")),
    latitude: v.number(),
    longitude: v.number(),
    lengthM: v.number(),
    widthM: v.number(),
    scenePhotoId: v.optional(v.id("_storage")),
    partnerName: v.string(),
    partnerPhone: v.string(),
    patrolFrequency: v.string(),
    targetLaunchDate: v.string(),
  },
  handler: async (ctx, args) => {
    const spots = await ctx.db.query("spots").collect()
    const id = await ctx.db.insert("spots", {
      ...args,
      code: nextCode(spots.map((spot) => spot.code)),
      capacity: capacity(args.lengthM, args.widthM),
      status: "candidate",
      contractStatus: "none",
    })
    return id
  },
})
