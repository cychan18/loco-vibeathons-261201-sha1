import assert from "node:assert/strict"
import test from "node:test"
import { capacity, formatMeasure, usableArea } from "./capacity.ts"

test("8 米 × 2 米容量係 9", () => {
  assert.equal(capacity(8, 2), 9)
})

test("10 米 × 3 米容量係 17", () => {
  assert.equal(usableArea(10, 3), 24)
  assert.equal(capacity(10, 3), 17)
  assert.equal(formatMeasure(usableArea(10, 3)), "24")
})

test("1 米 × 5 米容量係 0", () => {
  assert.equal(capacity(1, 5), 0)
})

test("闊未夠一部單車容量係 0", () => {
  assert.equal(capacity(8, 0.6), 0)
})

test("種子核對 12×4、10×2、14×3", () => {
  assert.equal(capacity(12, 4), 27)
  assert.equal(capacity(10, 2), 11)
  assert.equal(capacity(14, 3), 24)
})
