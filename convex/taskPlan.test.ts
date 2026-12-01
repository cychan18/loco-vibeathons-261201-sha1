import assert from "node:assert/strict"
import test from "node:test"
import { tasksForBrand } from "./taskPlan.ts"

test("LocoBike 得三項", () => {
  const tasks = tasksForBrand("locobike", "2026-12-03")
  assert.deepEqual(
    tasks.map((task) => task.kind),
    ["fence", "fleet", "street"],
  )
})

test("Harbour Go 得四項", () => {
  const tasks = tasksForBrand("harbourgo", "2026-12-22")
  assert.deepEqual(
    tasks.map((task) => task.kind),
    ["rack", "iot", "bikes", "roster"],
  )
})

test("共享區六項而且唔包含 bikes", () => {
  const tasks = tasksForBrand("shared", "2026-12-22")
  assert.deepEqual(
    tasks.map((task) => task.kind),
    ["fence", "fleet", "street", "rack", "iot", "roster"],
  )
  assert.equal(tasks.filter((task) => task.department === "ops").length, 1)
  assert.equal(tasks.find((task) => task.department === "ops")?.kind, "fleet")
})

test("將軍澳目標上線日 2026-12-03，Ops 截止日係 2026-11-30", () => {
  const ops = tasksForBrand("locobike", "2026-12-03").find((task) => task.kind === "fleet")
  assert.equal(ops?.dueDate, "2026-11-30")
})

test("Harbour Go 泊架截止日係目標上線日減 14 個香港日", () => {
  const rack = tasksForBrand("harbourgo", "2026-12-22").find((task) => task.kind === "rack")
  assert.equal(rack?.dueDate, "2026-12-08")
  assert.equal(rack?.label, true)
  assert.equal(rack?.gate, true)
  assert.equal(rack?.title, "訂造泊架或站牌，上傳標籤相")
})
