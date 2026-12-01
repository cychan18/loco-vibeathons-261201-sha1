import { FieldSpotGate } from "@/components/field/FieldGate"

export default async function FieldSpotPage({ params }: { params: Promise<{ spotId: string }> }) {
  const { spotId } = await params
  return <FieldSpotGate spotId={spotId} />
}
