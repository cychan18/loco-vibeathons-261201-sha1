const BIKE_LENGTH_M = 2
const BIKE_WIDTH_M = 0.7

export function usableArea(lengthM: number, widthM: number): number {
  return lengthM * widthM * 0.8
}

export function capacity(lengthM: number, widthM: number): number {
  if (lengthM < BIKE_LENGTH_M || widthM < BIKE_WIDTH_M) return 0
  return Math.floor(usableArea(lengthM, widthM) / (BIKE_LENGTH_M * BIKE_WIDTH_M))
}

export function formatMeasure(value: number): string {
  const rounded = Math.round(value * 10) / 10
  return Number.isInteger(rounded) ? String(rounded) : rounded.toFixed(1)
}
