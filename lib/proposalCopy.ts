import type { Brand } from "@/convex/taskPlan"

export function suitabilityLines(brand: Brand): string[] {
  const locobike = [
    "呢段地面接住單車徑，電子圍欄可以沿住標記收住，單車唔使停出通道。",
    "地面標記同街頭巡查由營運方負責，合作方提供地面範圍。",
  ]
  const harbour = [
    "海濱位置有行人流，適合專用泊架，站牌向住單車徑。",
    "海濱巡邏大使按檔案頻次排班；站牌若要電源，由合作方提供。",
  ]
  if (brand === "locobike") return locobike
  if (brand === "harbourgo") return harbour
  return [...locobike, ...harbour]
}

export function clauseLines(brand: Brand): string[] {
  const locobike = "營運方負責地面標記同街頭巡查。合作方提供地面範圍。巡查頻次照檔案所載。"
  const harbour = "營運方安裝泊架或站牌，並安排海濱巡邏大使。合作方提供海濱位置。若果站牌需要電源，由合作方提供。"
  if (brand === "locobike") return [locobike]
  if (brand === "harbourgo") return [harbour]
  return [locobike, harbour]
}
