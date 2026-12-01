import { ProposalGate } from "@/components/field/FieldGate"

export default async function ProposalPage({ params }: { params: Promise<{ spotId: string }> }) {
  const { spotId } = await params
  return <ProposalGate spotId={spotId} />
}
