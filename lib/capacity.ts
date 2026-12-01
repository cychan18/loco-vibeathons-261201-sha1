const BIKE_LENGTH_M = 2
const BIKE_WIDTH_M = 0.7

export function capacity(lengthM: number, widthM: number): number {
  if (lengthM < BIKE_LENGTH_M || widthM < BIKE_WIDTH_M) return 0
  const usable = lengthM * widthM * 0.8
  return Math.floor(usable / (BIKE_LENGTH_M * BIKE_WIDTH_M))
}
