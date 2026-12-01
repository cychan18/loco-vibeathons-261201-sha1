import assert from "node:assert/strict"
import test from "node:test"
import { isTaskAlert } from "./taskAlert.ts"

const morning = new Date("2026-12-01T02:00:00.000Z")

test("受阻任務標紅", () => {
  assert.equal(
    isTaskAlert({ status: "blocked", dueDate: "2026-12-20" }, morning),
    true,
  )
})

test("已完成唔標紅", () => {
  assert.equal(
    isTaskAlert({ status: "done", dueDate: "2026-11-01" }, morning),
    false,
  )
})

test("截止日已過標紅", () => {
  assert.equal(
    isTaskAlert({ status: "todo", dueDate: "2026-11-30" }, morning),
    true,
  )
})

test("截止日係香港今日標紅", () => {
  assert.equal(
    isTaskAlert({ status: "todo", dueDate: "2026-12-01" }, morning),
    true,
  )
})

test("將軍澳 Patrol 朝早距離截止日完結多過 24 小時，唔標紅", () => {
  assert.equal(
    isTaskAlert({ status: "todo", dueDate: "2026-12-02" }, morning),
    false,
  )
})

test("距截止日完結不足 24 小時標紅", () => {
  const late = new Date("2026-12-01T18:30:00.000Z")
  assert.equal(
    isTaskAlert({ status: "todo", dueDate: "2026-12-02" }, late),
    true,
  )
})
