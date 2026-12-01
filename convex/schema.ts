import { defineSchema, defineTable } from "convex/server"
import { v } from "convex/values"

const brand = v.union(v.literal("locobike"), v.literal("harbourgo"), v.literal("shared"))
const spotStatus = v.union(v.literal("candidate"), v.literal("preparing"), v.literal("live"))
const department = v.union(
  v.literal("it"),
  v.literal("ops"),
  v.literal("patrol"),
  v.literal("sourcing"),
  v.literal("marshal"),
)
const taskStatus = v.union(
  v.literal("todo"),
  v.literal("doing"),
  v.literal("blocked"),
  v.literal("done"),
)

export default defineSchema({
  spots: defineTable({
    code: v.string(),
    name: v.string(),
    district: v.string(),
    address: v.string(),
    brand,
    status: spotStatus,
    latitude: v.number(),
    longitude: v.number(),
    lengthM: v.number(),
    widthM: v.number(),
    capacity: v.number(),
    scenePhotoId: v.optional(v.id("_storage")),
    partnerName: v.string(),
    partnerPhone: v.string(),
    patrolFrequency: v.string(),
    targetLaunchDate: v.optional(v.string()),
    contractStatus: v.union(v.literal("none"), v.literal("signed")),
    signedAt: v.optional(v.number()),
    launchedAt: v.optional(v.number()),
  })
    .index("by_code", ["code"])
    .index("by_status", ["status"]),
  tasks: defineTable({
    spotId: v.id("spots"),
    department,
    kind: v.string(),
    title: v.string(),
    dueDate: v.string(),
    status: taskStatus,
    blockedReason: v.optional(v.string()),
    labelPhotoId: v.optional(v.id("_storage")),
    label: v.boolean(),
    gate: v.boolean(),
  })
    .index("by_spot", ["spotId"])
    .index("by_spot_and_kind", ["spotId", "kind"]),
})
