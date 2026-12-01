"use client"

import { useMutation, useQuery } from "convex/react"
import { useSyncExternalStore } from "react"
import { api } from "@/convex/_generated/api"
import { convexEnabled } from "@/components/convex-provider"
import { OfficeScreen } from "@/components/office/OfficeScreen"
import {
  confirmDemoContract,
  getDemoServerSnapshot,
  getDemoSnapshot,
  launchDemoSpot,
  setDemoLabelPhoto,
  setDemoTaskStatus,
  subscribeDemo,
} from "@/lib/demoStore"
import type { TaskStatus } from "@/lib/model"

export function OfficeGate() {
  if (!convexEnabled()) return <DemoOffice />
  return <ConvexOffice />
}

function DemoOffice() {
  const data = useSyncExternalStore(subscribeDemo, getDemoSnapshot, getDemoServerSnapshot)
  return (
    <OfficeScreen
      spots={data.spots}
      tasks={data.tasks}
      onConfirm={confirmDemoContract}
      onStatus={setDemoTaskStatus}
      onLabelPhoto={(taskId, file) => {
        const reader = new FileReader()
        reader.onload = () => setDemoLabelPhoto(taskId, String(reader.result))
        reader.readAsDataURL(file)
      }}
      onLaunch={launchDemoSpot}
    />
  )
}

function ConvexOffice() {
  const spots = useQuery(api.spots.list) ?? []
  const tasks = useQuery(api.spots.tasks) ?? []
  const confirm = useMutation(api.confirmContract.confirm)
  const setStatus = useMutation(api.tasks.setStatus)
  const setLabel = useMutation(api.tasks.setLabelPhoto)
  const uploadUrl = useMutation(api.tasks.generateUploadUrl)
  const launch = useMutation(api.launch.launch)
  return (
    <OfficeScreen
      spots={spots}
      tasks={tasks}
      onConfirm={(spotId) => void confirm({ spotId })}
      onStatus={(taskId, status: TaskStatus, reason) => void setStatus({ taskId, status, blockedReason: reason })}
      onLabelPhoto={(taskId, file) => {
        void upload(uploadUrl, file).then((storageId) => setLabel({ taskId, storageId }))
      }}
      onLaunch={(spotId) => void launch({ spotId })}
    />
  )
}

async function upload(uploadUrl: () => Promise<string>, file: File) {
  const url = await uploadUrl()
  const response = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": file.type },
    body: file,
  })
  const json = (await response.json()) as { storageId: string }
  return json.storageId
}
