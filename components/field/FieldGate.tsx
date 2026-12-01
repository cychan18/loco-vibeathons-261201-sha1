"use client"

import { useMutation, useQuery } from "convex/react"
import { useSyncExternalStore } from "react"
import { api } from "@/convex/_generated/api"
import { convexEnabled } from "@/components/convex-provider"
import { FieldHome, FieldSpot } from "@/components/field/FieldScreens"
import { ProposalPages } from "@/components/field/ProposalPages"
import { createDemoSpot, getDemoServerSnapshot, getDemoSnapshot, subscribeDemo } from "@/lib/demoStore"

export function FieldHomeGate() {
  if (!convexEnabled()) return <DemoFieldHome />
  return <ConvexFieldHome />
}

export function FieldSpotGate({ spotId }: { spotId: string }) {
  if (!convexEnabled()) return <DemoFieldSpot spotId={spotId} />
  return <ConvexFieldSpot spotId={spotId} />
}

export function ProposalGate({ spotId }: { spotId: string }) {
  if (!convexEnabled()) return <DemoProposal spotId={spotId} />
  return <ConvexProposal spotId={spotId} />
}

function useDemo() {
  return useSyncExternalStore(subscribeDemo, getDemoSnapshot, getDemoServerSnapshot)
}

function DemoFieldHome() {
  const data = useDemo()
  return <FieldHome spots={data.spots} onCreate={createDemoSpot} />
}

function DemoFieldSpot({ spotId }: { spotId: string }) {
  const data = useDemo()
  const spot = data.spots.find((item) => item.id === spotId)
  if (!spot) return <p className="p-6">搵唔到泊位</p>
  return <FieldSpot spot={spot} />
}

function DemoProposal({ spotId }: { spotId: string }) {
  const data = useDemo()
  const spot = data.spots.find((item) => item.id === spotId)
  if (!spot) return <p className="p-6">搵唔到泊位</p>
  return <ProposalPages spot={spot} taskCount={data.tasks.filter((task) => task.spotId === spotId).length} />
}

function ConvexFieldHome() {
  const spots = useQuery(api.spots.list) ?? []
  const create = useMutation(api.field.create)
  const uploadUrl = useMutation(api.tasks.generateUploadUrl)
  return (
    <FieldHome
      spots={spots}
      onCreate={async (input) => {
        let scenePhotoId: string | undefined
        if (input.scenePhotoUrl?.startsWith("data:")) {
          const file = await (await fetch(input.scenePhotoUrl)).blob()
          const url = await uploadUrl()
          const response = await fetch(url, { method: "POST", headers: { "Content-Type": file.type }, body: file })
          scenePhotoId = ((await response.json()) as { storageId: string }).storageId
        }
        return await create({
          name: input.name,
          district: input.district,
          address: input.address,
          brand: input.brand,
          latitude: input.latitude,
          longitude: input.longitude,
          lengthM: input.lengthM,
          widthM: input.widthM,
          scenePhotoId,
          partnerName: input.partnerName,
          partnerPhone: input.partnerPhone,
          patrolFrequency: input.patrolFrequency,
          targetLaunchDate: input.targetLaunchDate,
        })
      }}
    />
  )
}

function ConvexFieldSpot({ spotId }: { spotId: string }) {
  const spots = useQuery(api.spots.list) ?? []
  const spot = spots.find((item: { id: string }) => item.id === spotId)
  if (!spot) return <p className="p-6">搵唔到泊位</p>
  return <FieldSpot spot={spot} />
}

function ConvexProposal({ spotId }: { spotId: string }) {
  const spots = useQuery(api.spots.list) ?? []
  const tasks = useQuery(api.spots.tasks) ?? []
  const spot = spots.find((item: { id: string }) => item.id === spotId)
  if (!spot) return <p className="p-6">搵唔到泊位</p>
  return (
    <ProposalPages
      spot={spot}
      taskCount={tasks.filter((task: { spotId: string }) => task.spotId === spotId).length}
    />
  )
}
